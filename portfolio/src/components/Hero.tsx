import Link from "next/link";
import ProfileSlideshow from "./ProfileSlideshow";
import LogoLoop from "./PartnerLogos";
import { assetUrl } from "@/lib/content";
import RotatingText from "./RotatingText";
import { ArrowRightIcon, ExternalLinkIcon } from "./icons";
import type { Logo, Profile } from "@/lib/content";

export default function Hero({ profile, logos = [] }: { profile: Profile; logos?: Logo[] }) {
  // Use every uploaded photo; fall back to the single photo from older saves
  const photos = profile.photos?.length ? profile.photos : profile.photo ? [profile.photo] : [];
  const logoItems = logos.map((logo) => ({
    src: assetUrl(logo.image),
    alt: logo.name,
    title: logo.name,
    href: logo.href || undefined,
  }));
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <section className="mx-auto grid w-full max-w-[1700px] min-w-0 items-center justify-between gap-8 sm:gap-10 lg:gap-12 overflow-x-clip px-4 sm:px-6 md:px-8 pt-16 sm:pt-20 pb-12 sm:pb-16 md:pt-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
      <div className="fade-up min-w-0">
        <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-3 sm:px-3.5 py-1.5 text-xs font-medium text-neutral-700 backdrop-blur dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-300">
          <span className="h-2 w-2 shrink-0 rounded-full bg-neutral-900 dark:bg-white" />
          <span className="truncate">{profile.availability}</span>
        </span>

        <h1 className="mt-5 sm:mt-6 break-words text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Hi, I&apos;m {profile.name}.
        </h1>
        <p className="mt-2.5 sm:mt-3 break-words text-lg sm:text-2xl font-medium leading-snug text-neutral-500 dark:text-neutral-400">
          I&apos;m a{" "}
          <span className="inline-block text-neutral-900 dark:text-white">
            <RotatingText words={profile.roles} />
          </span>
        </p>
        <p className="mt-4 sm:mt-6 max-w-2xl break-words text-base sm:text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
          {profile.tagline}
        </p>

        <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-2.5 sm:gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-neutral-900 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-white transition hover:opacity-90 dark:bg-white dark:text-neutral-900"
          >
            View projects
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-neutral-300 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-900/5 dark:border-neutral-700 dark:text-white dark:hover:bg-white/10"
          >
            Contact me
          </Link>
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            Resume
            <ExternalLinkIcon className="h-4 w-4 shrink-0" />
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-4 py-2 text-sm font-medium text-neutral-800 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-200"
          >
            GitHub
            <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
          </a>
          <a
            href={profile.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white/70 px-4 py-2 text-sm font-medium text-neutral-800 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900/70 dark:text-neutral-200"
          >
            LinkedIn
            <ExternalLinkIcon className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        <dl className="mt-10 sm:mt-12 grid w-full max-w-lg grid-cols-3 gap-3 sm:gap-6 border-t border-neutral-200 pt-6 sm:pt-8 dark:border-neutral-800">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <dt className="break-words text-[11px] sm:text-xs text-neutral-500 dark:text-neutral-400">{stat.label}</dt>
              <dd className="mt-1 break-words text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="fade-up relative mx-auto w-full max-w-sm sm:max-w-md min-w-0 lg:mx-0 lg:ml-auto lg:max-w-[460px]">
        <div className="absolute -inset-2 sm:-inset-4 -z-10 rounded-[2rem] bg-neutral-900/5 blur-2xl dark:bg-white/5" />
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-white/60 bg-neutral-100 shadow-2xl shadow-neutral-900/10 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/50">
          <ProfileSlideshow photos={photos} alt={`Portrait of ${profile.name}`} initials={initials} />
        </div>

        {logoItems.length > 0 && (
          <div className="mt-6 sm:mt-8 w-full max-w-full overflow-hidden">
            <LogoLoop logos={logoItems} logoHeight={32} gap={44} speed={60} fadeOut fadeOutWidth={0.15} scaleOnHover ariaLabel="Logos" />
          </div>
        )}
      </div>
    </section>
  );
}