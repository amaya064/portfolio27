"use client";

import { useState } from "react";


const inputClass =
  "w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder:text-neutral-400 transition focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-white dark:focus:ring-white/10";

export default function ContactForm({ email: contactEmail }: { email: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  // No backend is needed: this opens the visitor's email app with the message filled in.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const body = `${message}\n\nFrom: ${name} <${email}>`;
    const mailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
      subject || `Portfolio enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Full name
          </label>
          <input id="name" name="name" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} placeholder="Jane Doe" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
            Email
          </label>
          <input id="email" name="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} placeholder="jane@example.com" autoComplete="email" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Subject
        </label>
        <input id="subject" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} className={inputClass} placeholder="Project enquiry, job opportunity, etc." />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Message
        </label>
        <textarea id="message" name="message" required rows={6} value={message} onChange={(e) => setMessage(e.target.value)} className={`${inputClass} resize-y`} placeholder="Tell me a little about your idea or opportunity..." />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 sm:w-auto dark:bg-white dark:text-neutral-900"
      >
        Send message
      </button>

      {sent && (
        <p role="status" className="text-sm text-neutral-500 dark:text-neutral-400">
          Your email app should open with your message ready. If it does not, write to{" "}
          <a href={`mailto:${contactEmail}`} className="font-medium text-neutral-900 underline dark:text-white">
            {contactEmail}
          </a>{" "}
          directly.
        </p>
      )}
    </form>
  );
}
