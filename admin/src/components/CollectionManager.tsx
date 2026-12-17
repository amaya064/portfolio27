"use client";

import { useCallback, useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import type { Resource } from "@/config/resources";
import { Alert, Button, Card, Field, ImageUploader, inputClass } from "./ui";
import { EditIcon, PlusIcon, TrashIcon } from "./icons";

type Item = { id: string } & Record<string, unknown>;
type FormValues = Record<string, string>;

function toFormValues(resource: Resource, item?: Item): FormValues {
  const values: FormValues = {};
  for (const field of resource.fields) {
    const raw = item?.[field.name];
    if (field.type === "list") values[field.name] = Array.isArray(raw) ? raw.join(", ") : "";
    else values[field.name] = raw === undefined || raw === null ? "" : String(raw);
  }
  return values;
}

function toPayload(resource: Resource, values: FormValues) {
  const body: Record<string, unknown> = {};
  for (const field of resource.fields) {
    const value = (values[field.name] ?? "").trim();
    if (field.type === "list") body[field.name] = value.split(",").map((s) => s.trim()).filter(Boolean);
    else if (field.type === "number") body[field.name] = value === "" ? 0 : Number(value);
    else body[field.name] = value;
  }
  return body;
}

function capitalise(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export default function CollectionManager({ resource }: { resource: Resource }) {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null); // null = closed, "new" = new item
  const [values, setValues] = useState<FormValues>(() => toFormValues(resource));
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Loads the list again (used after save and delete)
  const load = useCallback(async () => {
    try {
      setItems(await api<Item[]>(`/api/${resource.endpoint}`, { auth: false }));
    } catch (err) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Could not load items" });
    } finally {
      setLoading(false);
    }
  }, [resource.endpoint]);

  // First load when the page opens
  useEffect(() => {
    let cancelled = false;
    api<Item[]>(`/api/${resource.endpoint}`, { auth: false })
      .then((data) => {
        if (!cancelled) setItems(data);
      })
      .catch((err) => {
        if (!cancelled) setMessage({ type: "error", text: err instanceof Error ? err.message : "Could not load items" });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [resource.endpoint]);

  function openNew() {
    setValues(toFormValues(resource));
    setEditingId("new");
    setMessage(null);
  }

  function openEdit(item: Item) {
    setValues(toFormValues(resource, item));
    setEditingId(item.id);
    setMessage(null);
  }

  function closeForm() {
    setEditingId(null);
    setMessage(null);
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const body = toPayload(resource, values);
      if (editingId === "new") {
        await api(`/api/${resource.endpoint}`, { method: "POST", body });
        setMessage({ type: "success", text: `${capitalise(resource.itemName)} added.` });
      } else {
        await api(`/api/${resource.endpoint}/${editingId}`, { method: "PUT", body });
        setMessage({ type: "success", text: `${capitalise(resource.itemName)} updated.` });
      }
      setEditingId(null);
      await load();
    } catch (err) {
      setMessage({ type: "error", text: err instanceof ApiError ? err.message : "Something went wrong" });
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: Item) {
    const label = String(item[resource.titleField] ?? resource.itemName);
    if (!window.confirm(`Delete "${label}"? This cannot be undone.`)) return;
    try {
      await api(`/api/${resource.endpoint}/${item.id}`, { method: "DELETE" });
      setMessage({ type: "success", text: `${capitalise(resource.itemName)} deleted.` });
      if (editingId === item.id) setEditingId(null);
      await load();
    } catch (err) {
      setMessage({ type: "error", text: err instanceof Error ? err.message : "Delete failed" });
    }
  }

  const countText = `${items.length} ${items.length === 1 ? resource.itemName : resource.itemName + "s"}`;

  return (
    <div className="space-y-6">
      {message && <Alert type={message.type}>{message.text}</Alert>}

      {editingId ? (
        <Card
          title={editingId === "new" ? `Add a ${resource.itemName}` : `Edit ${resource.itemName}`}
          description="Fill in the details below. Fields marked with a star are required."
          actions={<Button variant="ghost" size="sm" onClick={closeForm}>Cancel</Button>}
        >
          <form onSubmit={save} className="grid gap-6 md:grid-cols-2">
            {resource.fields.map((field) => {
              const id = `${resource.endpoint}-${field.name}`;
              const wide = field.type === "textarea" || field.type === "image";
              const wrapper = wide ? "md:col-span-2" : "";

              if (field.type === "image") {
                return (
                  <div key={field.name} className={wrapper}>
                    <ImageUploader
                      label={field.label}
                      hint={field.hint}
                      value={values[field.name] ?? ""}
                      onChange={(path) => setValues((v) => ({ ...v, [field.name]: path }))}
                    />
                  </div>
                );
              }

              return (
                <div key={field.name} className={wrapper}>
                  <Field label={`${field.label}${field.required ? " *" : ""}`} hint={field.hint} htmlFor={id}>
                    {field.type === "textarea" ? (
                      <textarea
                        id={id}
                        rows={4}
                        className={inputClass}
                        value={values[field.name] ?? ""}
                        onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                      />
                    ) : (
                      <input
                        id={id}
                        type={field.type === "number" ? "number" : "text"}
                        required={field.required}
                        className={inputClass}
                        value={values[field.name] ?? ""}
                        onChange={(e) => setValues((v) => ({ ...v, [field.name]: e.target.value }))}
                      />
                    )}
                  </Field>
                </div>
              );
            })}

            <div className="flex flex-wrap gap-3 border-t border-neutral-100 pt-6 md:col-span-2">
              <Button type="submit" disabled={saving} size="lg">
                {saving ? "Saving..." : "Save changes"}
              </Button>
              <Button variant="secondary" size="lg" onClick={closeForm}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <Card
          title={resource.title}
          description={loading ? "Loading..." : countText + " shown on your website"}
          actions={
            <Button onClick={openNew}>
              <PlusIcon className="h-4 w-4" /> Add {resource.itemName}
            </Button>
          }
        >
          {loading ? (
            <div className="space-y-3">
              {[0, 1].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-xl bg-neutral-100" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50/60 px-6 py-12 text-center">
              <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-neutral-500 shadow-sm">
                <PlusIcon className="h-5 w-5" />
              </span>
              <p className="font-semibold">No {resource.title.toLowerCase()} yet</p>
              <p className="mt-1 text-sm text-neutral-500">Click &quot;Add {resource.itemName}&quot; to create your first one.</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item, index) => {
                const title = String(item[resource.titleField] ?? "Untitled");
                const subtitle = resource.subtitleField ? String(item[resource.subtitleField] ?? "") : "";
                return (
                  <li
                    key={item.id}
                    className="group flex flex-wrap items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 transition hover:border-neutral-300 hover:shadow-sm"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-sm font-bold text-neutral-600">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-semibold text-neutral-900">{title}</p>
                      {subtitle && <p className="truncate text-sm text-neutral-500">{subtitle}</p>}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="secondary" size="sm" onClick={() => openEdit(item)} title="Edit">
                        <EditIcon className="h-4 w-4" /> Edit
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => remove(item)} title="Delete">
                        <TrashIcon className="h-4 w-4" /> Delete
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      )}
    </div>
  );
}
