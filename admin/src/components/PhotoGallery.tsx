"use client";

import { useState } from "react";
import { assetUrl, uploadImage } from "@/lib/api";
import { Field } from "./ui";
import { UploadIcon } from "./icons";

// Manages several profile photos: add, remove and reorder. The first photo is the main one.
export default function PhotoGallery({ value, onChange }: { value: string[]; onChange: (paths: string[]) => void }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError("");
    setUploading(true);
    try {
      const added: string[] = [];
      for (const file of Array.from(files)) {
        added.push(await uploadImage(file));
      }
      onChange([...value, ...added]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= value.length) return;
    const next = [...value];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }

  function remove(index: number) {
    onChange(value.filter((_, i) => i !== index));
  }

  return (
    <Field label="Profile photos" hint="The first photo is the main one. Photos rotate on your home page with a smooth fade. Hover a photo to move or remove it.">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {value.map((path, index) => (
          <div key={`${path}-${index}`} className="group relative aspect-square overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-neutral-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl(path)} alt={`Profile photo ${index + 1}`} className="h-full w-full object-cover" />

            {index === 0 && (
              <span className="absolute left-2 top-2 rounded-full bg-neutral-900 px-2.5 py-1 text-xs font-semibold text-white shadow">
                Main
              </span>
            )}

            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-2.5 opacity-100 transition md:opacity-0 md:group-hover:opacity-100">
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  aria-label="Move photo left"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-900 shadow transition hover:bg-neutral-100 disabled:opacity-40"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === value.length - 1}
                  aria-label="Move photo right"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-neutral-900 shadow transition hover:bg-neutral-100 disabled:opacity-40"
                >
                  ›
                </button>
              </div>
              <button
                type="button"
                onClick={() => remove(index)}
                aria-label="Remove photo"
                className="flex h-8 items-center justify-center rounded-full bg-red-600 px-3 text-xs font-semibold text-white shadow transition hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-neutral-300 bg-neutral-50 text-sm font-medium text-neutral-500 transition hover:border-neutral-900 hover:text-neutral-900">
          <UploadIcon className="h-6 w-6" />
          {uploading ? "Uploading..." : "Add photos"}
          <input
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="sr-only"
            disabled={uploading}
            onChange={(e) => {
              handleFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </Field>
  );
}
