"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, ApiError, saveToken } from "@/lib/api";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api<{ token: string }>("/api/auth/login", {
        method: "POST",
        body: { email, password },
        auth: false,
      });
      saveToken(data.token);
      router.replace("/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not log in");
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-neutral-100 lg:grid-cols-2">
      {/* Brand panel */}
      <section className="relative hidden flex-col justify-between overflow-hidden bg-neutral-900 p-12 text-white lg:flex">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-white/5" />
        <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-white/5" />
        <div className="relative flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-sm font-bold text-neutral-900">PA</span>
          <span className="text-lg font-semibold">Portfolio Admin</span>
        </div>
        <div className="relative max-w-md">
          <h2 className="text-4xl font-bold leading-tight">Your portfolio, always up to date.</h2>
          <p className="mt-5 text-neutral-300 leading-relaxed">
            Change your name, photo, projects and experience in one place. Every save appears on your website straight away.
          </p>
        </div>
        <p className="relative text-sm text-neutral-400">Secure admin access</p>
      </section>

      {/* Form */}
      <section className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 text-sm font-bold text-white">PA</span>
            <span className="text-lg font-semibold">Portfolio Admin</span>
          </div>

          <div className="rounded-3xl border border-neutral-200/80 bg-white p-8 shadow-xl shadow-neutral-900/5 md:p-10">
            <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-sm text-neutral-500">Sign in to change your portfolio content.</p>

            <form onSubmit={login} className="mt-8 space-y-5">
              {error && <Alert type="error">{error}</Alert>}
              <Field label="Email" htmlFor="email">
                <input id="email" type="email" required autoComplete="username" placeholder="you@example.com" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
              <Field label="Password" htmlFor="password">
                <input id="password" type="password" required autoComplete="current-password" placeholder="Your password" className={inputClass} value={password} onChange={(e) => setPassword(e.target.value)} />
              </Field>
              <Button type="submit" disabled={loading} size="lg">
                <span className="w-full text-center">{loading ? "Signing in..." : "Sign in"}</span>
              </Button>
            </form>
          </div>
          <p className="mt-6 text-center text-xs text-neutral-500">Having trouble? Check the email and password in your backend .env file.</p>
        </div>
      </section>
    </main>
  );
}
