"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./icons";
import { navLinks } from "@/data/portfolio";

export default function Navbar({ name }: { name: string }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    // Sticky keeps the bar visible while scrolling. top-4 and px-4 leave a gap
    // from the top and sides, so it floats instead of sticking to the edges.
    <header className="sticky top-4 z-50 px-4">
      <nav
        className="glass relative mx-auto flex max-w-5xl items-center justify-between rounded-full border border-neutral-200/70 bg-white/75 px-4 py-2.5 shadow-lg shadow-neutral-900/5 backdrop-blur-xl sm:px-5 dark:border-white/10 dark:bg-neutral-900/75 dark:shadow-black/30"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="rounded-full px-3 py-1.5 text-base font-semibold tracking-tight text-neutral-900 transition hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:text-white dark:focus-visible:ring-white/50"
          onClick={() => setMenuOpen(false)}
        >
          {name}
        </Link>

        <ul className="hidden items-center gap-1 rounded-full bg-neutral-900/[0.03] p-1 md:flex dark:bg-white/[0.04]">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:focus-visible:ring-white/50 ${
                    active
                      ? "bg-neutral-900 text-white shadow-md shadow-neutral-900/15 dark:bg-white dark:text-neutral-900 dark:shadow-black/30"
                      : "text-neutral-600 hover:bg-neutral-900/5 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 hover:bg-neutral-900/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:text-neutral-300 dark:hover:bg-white/10 dark:focus-visible:ring-white/50 md:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {menuOpen && (
          <ul
            id="mobile-menu"
            className="glass absolute inset-x-0 top-full mt-3 flex flex-col gap-1 overflow-hidden rounded-2xl border border-neutral-200/70 bg-white/90 p-2 shadow-xl shadow-neutral-900/10 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-neutral-900/90 dark:shadow-black/40"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-full px-4 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900/40 dark:focus-visible:ring-white/50 ${
                      active
                        ? "bg-neutral-900 text-white shadow-md shadow-neutral-900/15 dark:bg-white dark:text-neutral-900"
                        : "text-neutral-700 hover:bg-neutral-900/5 dark:text-neutral-200 dark:hover:bg-white/10"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span
                        aria-hidden
                        className="h-1.5 w-1.5 rounded-full bg-white dark:bg-neutral-900"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </header>
  );
}