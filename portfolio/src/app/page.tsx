import type { CSSProperties } from "react";
import Link from "next/link";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import { ArrowRightIcon } from "@/components/icons";
import { getContent } from "@/lib/content";

const wordAnimationCss = `
@keyframes wordIn {
  from { opacity: 0; transform: translateY(0.6em); filter: blur(6px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
.word-in {
  display: inline-block;
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .word-in {
    animation: wordIn 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
    animation-delay: var(--d);
  }
}
@media (prefers-reduced-motion: reduce) {
  .word-in { opacity: 1; }
}
`;

export default async function HomePage() {
  const { profile, projects, logos } = await getContent();
  const featured = projects.slice(0, 3);
  const introWords = profile.intro.split(" ");
  const titleWords = "A bit about my work".split(" ");

  return (
    <>
      <style>{wordAnimationCss}</style>

      <Hero profile={profile} logos={logos} />

      <section className="mx-auto max-w-[1700px] px-4 md:px-8 pb-16">
        <div className="relative grid gap-10 overflow-hidden rounded-3xl border border-neutral-200 bg-gradient-to-br from-white via-white to-neutral-50 p-8 shadow-sm md:p-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16 dark:border-neutral-800 dark:from-neutral-900 dark:via-neutral-900 dark:to-neutral-950">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-neutral-900/5 blur-3xl dark:bg-white/5"
          />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-neutral-900 dark:bg-white" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">About me</p>
            </div>
            <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-neutral-900 md:text-5xl lg:text-6xl dark:text-white">
              {titleWords.map((word, i) => (
                <span key={`t-${i}`} className="word-in" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
                  {word}
                </span>
              )).reduce<React.ReactNode[]>((acc, el, i) => (i === 0 ? [el] : [...acc, " ", el]), [])}
            </h2>
          </div>
          <p className="relative border-l-2 border-neutral-900 pl-6 text-lg leading-relaxed text-neutral-600 md:text-xl dark:border-white dark:text-neutral-400">
            {introWords.map((word, i) => (
              <span key={`i-${i}`} className="word-in" style={{ "--d": `${300 + i * 35}ms` } as CSSProperties}>
                {word}
              </span>
            )).reduce<React.ReactNode[]>((acc, el, i) => (i === 0 ? [el] : [...acc, " ", el]), [])}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] px-4 md:px-8 py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">Selected work</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl dark:text-white">Featured projects</h2>
          </div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:underline dark:text-white">
            All projects <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1700px] px-4 md:px-8 pb-8">
        <div className="glass flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900 md:text-3xl dark:text-white">Have a project in mind?</h2>
            <p className="mt-2 max-w-xl text-neutral-600 dark:text-neutral-400">
              I&apos;m always happy to talk about new ideas, collaborations and opportunities.
            </p>
          </div>
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-neutral-900">
            Let&apos;s talk <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}