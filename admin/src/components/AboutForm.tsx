"use client";

import { useEffect, useState } from "react";
import { api, ApiError } from "@/lib/api";
import { Alert, Button, Card, Field, inputClass } from "./ui";
import { CheckCircleIcon } from "./icons";

type About = { paragraphs: string[]; skills: string[]; highlights: string[] };

export default function AboutForm() {
  const [paragraphs, setParagraphs] = useState("");
  const [skills, setSkills] = useState("");
  const [highlights, setHighlights] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    api<{ about: About }>("/api/profile", { auth: false })
      .then((p) => {
        setParagraphs(p.about.paragraphs.join("\n\n"));
        setSkills(p.about.skills.join(", "));
        setHighlights(p.about.highlights.join("\n"));
      })
      .catch((err) => setMessage({ type: "error", text: err instanceof Error ? err.message : "Could not load" }))
      .finally(() => setLoading(false));
  }, []);

  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await api("/api/profile", {
        method: "PUT",
        body: {
          about: {
            // paragraphs are separated by a blank line
            paragraphs: paragraphs.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
            skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
            highlights: highlights.split("\n").map((s) => s.trim()).filter(Boolean),
          },
        },
      });
      setMessage({ type: "success", text: "About page saved." });
    } catch (err) {
      setMessage({ type: "error", text: err instanceof ApiError ? err.message : "Could not save" });
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-neutral-500">Loading...</p>;

  return (
    <form onSubmit={save} className="space-y-6 pb-28">
      {message && <Alert type={message.type}>{message.text}</Alert>}

      <Card title="About text" description="Leave a blank line between paragraphs.">
        <textarea rows={8} className={inputClass} value={paragraphs} onChange={(e) => setParagraphs(e.target.value)} />
      </Card>

      <Card title="Skills & tools" description="Separate skills with commas.">
        <Field label="Skills" htmlFor="skills"><textarea id="skills" rows={3} className={inputClass} value={skills} onChange={(e) => setSkills(e.target.value)} /></Field>
      </Card>

      <Card title="What I bring" description="One point per line.">
        <textarea rows={5} className={inputClass} value={highlights} onChange={(e) => setHighlights(e.target.value)} />
      </Card>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <p className="hidden items-center gap-2 text-sm text-neutral-500 sm:flex">
            <CheckCircleIcon className="h-4 w-4" /> Changes appear on your website after you save.
          </p>
          <Button type="submit" disabled={saving} size="lg">{saving ? "Saving..." : "Save about page"}</Button>
        </div>
      </div>
    </form>
  );
}
