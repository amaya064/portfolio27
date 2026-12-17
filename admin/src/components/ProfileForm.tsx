"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Alert, Button, Card, Field, inputClass } from "./ui";
import PhotoGallery from "./PhotoGallery";
import { CheckCircleIcon } from "./icons";

type Profile = {
  name: string;
  role: string;
  roles: string[];
  tagline: string;
  intro: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  photo: string;
  photos: string[];
  resumeUrl: string;
  socials: { github: string; linkedin: string };
  stats: { value: string; label: string }[];
};

type FormState = {
  name: string;
  role: string;
  roles: string;
  tagline: string;
  intro: string;
  location: string;
  email: string;
  phone: string;
  availability: string;
  photo: string;
  resumeUrl: string;
  github: string;
  linkedin: string;
  stats: string;
};

const emptyForm: FormState = {
  name: "", role: "", roles: "", tagline: "", intro: "", location: "", email: "",
  phone: "", availability: "", photo: "", resumeUrl: "", github: "", linkedin: "", stats: "",
};

export default function ProfileForm() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [photos, setPhotos] = useState<string[]>([]);

  useEffect(() => {
    api<Profile>("/api/profile", { auth: false })
      .then((p) => {
        setPhotos(p.photos?.length ? p.photos : p.photo ? [p.photo] : []);
        setForm({
          name: p.name, role: p.role, roles: p.roles.join("\n"), tagline: p.tagline, intro: p.intro,
          location: p.location, email: p.email, phone: p.phone, availability: p.availability,
          photo: p.photo, resumeUrl: p.resumeUrl, github: p.socials?.github ?? "",
          linkedin: p.socials?.linkedin ?? "",
          stats: p.stats.map((s) => `${s.value} | ${s.label}`).join("\n"),
        });
      })
      .catch((err) => setMessage({ type: "error", text: err instanceof Error ? err.message : "Could not load profile" }))
      .finally(() => setLoading(false));
  }, []);

  const set = (key: keyof FormState) => (value: string) => setForm((f) => ({ ...f, [key]: value }));
  const input = (key: keyof FormState) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(key)(e.target.value),
    className: inputClass,
  });

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    const lines = (text: string) => text.split("\n").map((s) => s.trim()).filter(Boolean);
    try {
      await api("/api/profile", {
        method: "PUT",
        body: {
          name: form.name,
          role: form.role,
          roles: lines(form.roles),
          tagline: form.tagline,
          intro: form.intro,
          location: form.location,
          email: form.email,
          phone: form.phone,
          availability: form.availability,
          photos,
          resumeUrl: form.resumeUrl,
          socials: { github: form.github, linkedin: form.linkedin },
          // one stat per line, written as "value | label"
          stats: lines(form.stats).map((line) => {
            const [value = "", ...rest] = line.split("|");
            return { value: value.trim(), label: rest.join("|").trim() };
          }),
        },
      });
      setMessage({ type: "success", text: "Profile saved. Your website shows the changes on the next page refresh." });
    } catch (err) {
      setMessage({ type: "error", text: err instanceof ApiError ? err.message : "Could not save" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-neutral-500">Loading profile...</p>;

  return (
    <form onSubmit={save} className="space-y-6 pb-28">
      {message && <Alert type={message.type}>{message.text}</Alert>}

      <Card title="Photos" description="Add one or more photos. They rotate smoothly on your home page.">
        <PhotoGallery value={photos} onChange={setPhotos} />
      </Card>

      <Card title="Introduction" description="The main text at the top of your home page.">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name" htmlFor="name"><input id="name" {...input("name")} /></Field>
          <Field label="Main role" htmlFor="role" hint="Shown on the footer and browser tab."><input id="role" {...input("role")} /></Field>
          <Field label="Rotating roles" htmlFor="roles" hint="One per line. These cycle after &quot;I&apos;m a&quot;.">
            <textarea id="roles" rows={4} {...input("roles")} />
          </Field>
          <Field label="Availability badge" htmlFor="availability"><input id="availability" {...input("availability")} /></Field>
          <div className="md:col-span-2">
            <Field label="Tagline" htmlFor="tagline"><input id="tagline" {...input("tagline")} /></Field>
          </div>
          <div className="md:col-span-2">
            <Field label="Intro text" htmlFor="intro" hint="Used on the About page.">
              <textarea id="intro" rows={3} {...input("intro")} />
            </Field>
          </div>
        </div>
      </Card>

      <Card title="Stats" description="Three short numbers shown under the buttons on the home page.">
        <Field label="Stats" hint="One per line in the format: value | label   (e.g. 3+ | Years of experience)">
          <textarea rows={4} {...input("stats")} />
        </Field>
      </Card>

      <Card title="Contact and links">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Email" htmlFor="email"><input id="email" type="email" {...input("email")} /></Field>
          <Field label="Phone" htmlFor="phone"><input id="phone" {...input("phone")} /></Field>
          <Field label="Location" htmlFor="location"><input id="location" {...input("location")} /></Field>
          <Field label="Resume link" htmlFor="resumeUrl" hint="Full link to your CV (PDF or web page)."><input id="resumeUrl" {...input("resumeUrl")} /></Field>
          <Field label="GitHub link" htmlFor="github"><input id="github" {...input("github")} /></Field>
          <Field label="LinkedIn link" htmlFor="linkedin"><input id="linkedin" {...input("linkedin")} /></Field>
        </div>
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <p className="hidden items-center gap-2 text-sm text-neutral-500 sm:flex">
            <CheckCircleIcon className="h-4 w-4" /> Changes appear on your website after you save.
          </p>
          <Button type="submit" disabled={saving} size="lg">{saving ? "Saving..." : "Save profile"}</Button>
        </div>
      </div>
    </form>
  );
}
