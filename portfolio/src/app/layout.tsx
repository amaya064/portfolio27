import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getContent } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const { profile } = await getContent();
  return {
    title: {
      default: `${profile.name} | ${profile.role}`,
      template: `%s | ${profile.name}`,
    },
    description: profile.tagline,
  };
}

// Runs before the page paints, so the saved (or system) theme applies with no flash.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var dark=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',dark);}catch(e){}})();`;

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { profile } = await getContent();
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-neutral-50 text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Decorative glow lives in its own layer so it never overrides the body colours. */}
        <div aria-hidden="true" className="page-glow pointer-events-none fixed inset-0 -z-10" />
        <Navbar name={profile.name} />
        <main className="flex-1">{children}</main>
        <Footer
          name={profile.name}
          role={profile.role}
          github={profile.socials.github}
          linkedin={profile.socials.linkedin}
        />
      </body>
    </html>
  );
}
