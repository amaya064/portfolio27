"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { api, clearToken, getToken, PORTFOLIO_URL } from "@/lib/api";
import { AwardIcon, DocIcon, ExternalIcon, FolderIcon, GradIcon, LayoutIcon, LogoutIcon, LogosIcon, UserIcon } from "./icons";

const sections = [
  {
    label: "Overview",
    items: [{ href: "/dashboard", label: "Dashboard", icon: LayoutIcon }],
  },
  {
    label: "Website content",
    items: [
      { href: "/dashboard/profile", label: "Profile & photo", icon: UserIcon },
      { href: "/dashboard/about", label: "About page", icon: DocIcon },
      { href: "/dashboard/projects", label: "Projects", icon: FolderIcon },
      { href: "/dashboard/education", label: "Education", icon: GradIcon },
      { href: "/dashboard/certifications", label: "Certifications", icon: AwardIcon },
      { href: "/dashboard/logos", label: "Logos", icon: LogosIcon },
    ],
  },
];

const allLinks = sections.flatMap((s) => s.items);

// Wraps every dashboard page: checks the login, shows the sidebar and the logout button.
export default function AdminShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    api<{ admin: { email: string } }>("/api/auth/me")
      .then((data) => {
        setEmail(data.admin.email);
        setReady(true);
      })
      .catch(() => {
        clearToken();
        router.replace("/login");
      });
  }, [router]);

  function logout() {
    clearToken();
    router.replace("/login");
  }

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-100">
        <div className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-sm text-neutral-600 shadow-sm">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-neutral-900" />
          Checking your login...
        </div>
      </div>
    );
  }

  const initial = email.charAt(0).toUpperCase() || "A";
  const isActive = (href: string) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));

  return (
    <div className="flex min-h-screen bg-neutral-100 text-neutral-900">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 flex-col border-r border-neutral-200 bg-white px-5 py-6 lg:flex">
        <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-900 text-sm font-bold text-white">PA</span>
          <div>
            <p className="font-bold leading-tight">Portfolio Admin</p>
            <p className="text-xs text-neutral-500">Manage your website</p>
          </div>
        </Link>

        <nav className="flex flex-1 flex-col gap-7 overflow-y-auto" aria-label="Dashboard">
          {sections.map((section) => (
            <div key={section.label}>
              <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-neutral-400">{section.label}</p>
              <div className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const active = isActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                        active
                          ? "bg-neutral-900 text-white shadow-sm"
                          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-4 flex items-center justify-between rounded-xl border border-neutral-200 px-4 py-3 text-sm font-medium text-neutral-700 transition hover:border-neutral-300 hover:bg-neutral-50"
        >
          View website
          <ExternalIcon className="h-4 w-4" />
        </a>

        <div className="flex items-center gap-3 rounded-xl bg-neutral-50 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-sm font-semibold text-white">{initial}</span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{email}</p>
            <p className="text-xs text-neutral-500">Administrator</p>
          </div>
          <button type="button" onClick={logout} title="Log out" aria-label="Log out" className="rounded-lg p-2 text-neutral-500 transition hover:bg-white hover:text-neutral-900">
            <LogoutIcon className="h-5 w-5" />
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar: mobile navigation and account on small screens */}
        <header className="sticky top-0 z-20 border-b border-neutral-200/80 bg-white/80 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-8">
            <Link href="/dashboard" className="flex items-center gap-2 font-bold lg:hidden">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-xs text-white">PA</span>
              Admin
            </Link>
            <p className="hidden text-sm text-neutral-500 lg:block">
              {allLinks.find((l) => isActive(l.href))?.label ?? "Dashboard"}
            </p>
            <div className="flex items-center gap-2 lg:hidden">
              <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-neutral-200 px-3.5 py-2 text-xs font-semibold">
                View site
              </a>
              <button type="button" onClick={logout} className="rounded-full bg-neutral-900 px-3.5 py-2 text-xs font-semibold text-white">
                Log out
              </button>
            </div>
          </div>
          <nav className="flex gap-2 overflow-x-auto px-5 pb-4 lg:hidden" aria-label="Dashboard mobile">
            {allLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                    active ? "bg-neutral-900 text-white" : "border border-neutral-200 bg-white text-neutral-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="flex-1 px-5 py-8 md:px-10 md:py-10">
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
