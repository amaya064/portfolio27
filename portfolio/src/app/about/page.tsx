import type { Metadata } from "next";
import { CheckIcon } from "@/components/icons";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "About" };

export default async function AboutPage() {
  const { profile, about: aboutDetails } = await getContent();
  return (
    <>
      <section className="mx-auto max-w-[1700px] space-y-8 px-4 pb-20 pt-20 md:px-8 md:pt-28">
        <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm md:p-10 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mx-auto max-w-4xl space-y-6">
            {aboutDetails.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph.slice(0, 30)}
                className={
                  index === 0
                    ? "text-xl font-medium leading-relaxed text-neutral-900 md:text-2xl dark:text-white"
                    : "text-lg leading-relaxed text-neutral-600 dark:text-neutral-400"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm md:p-8 dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-400">
            What I bring
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutDetails.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl bg-neutral-50 p-4 text-neutral-700 dark:bg-neutral-800/60 dark:text-neutral-300"
              >
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-neutral-900 dark:text-white" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm md:p-8 dark:border-neutral-800 dark:bg-neutral-900">
          <h2 className="text-xl font-semibold text-neutral-900 dark:text-white">Skills &amp; tools</h2>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {aboutDetails.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-2 text-sm font-medium text-neutral-800 transition hover:-translate-y-0.5 hover:shadow-md dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Based in", value: profile.location },
            { label: "Availability", value: profile.availability },
            { label: "Email", value: profile.email },
            { label: "Phone", value: profile.phone },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-neutral-400">
                {item.label}
              </dt>
              <dd className="mt-2 break-words font-medium text-neutral-900 dark:text-white">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}