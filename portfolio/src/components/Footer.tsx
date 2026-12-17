import Link from "next/link";
import { navLinks } from "@/data/portfolio";

type FooterProps = { name: string; role: string; github: string; linkedin: string };

export default function Footer({ name, role, github, linkedin }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-neutral-200 dark:border-neutral-800">
      <div className="mx-auto flex max-w-[1700px] flex-col items-center justify-between gap-6 px-4 md:px-8 py-10 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-semibold text-neutral-900 dark:text-white">{name}</p>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">{role}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-neutral-900 dark:hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5 text-sm text-neutral-600 dark:text-neutral-400">
          <a href={github} target="_blank" rel="noopener noreferrer" className="transition hover:text-neutral-900 dark:hover:text-white">
            GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-neutral-900 dark:hover:text-white">
            LinkedIn
          </a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-neutral-500 dark:text-neutral-500">
        © {name}. All rights reserved.
      </p>
    </footer>
  );
}
