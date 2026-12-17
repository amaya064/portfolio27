import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import EducationCard from "@/components/EducationCard";
import { CheckIcon } from "@/components/icons";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Education" };

export default async function EducationPage() {
  const { education, certifications } = await getContent();
  return (
    <>
      <PageHeader
        eyebrow="Background"
        title="Education"
        description="My academic background and the certifications that support my professional work."
      />

      <section className="mx-auto grid max-w-[1700px] gap-12 px-4 md:px-8 pb-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Academic history</h2>
          <ol className="relative space-y-8 before:absolute before:left-[17px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-neutral-200 dark:before:bg-neutral-800">
            {education.map((item) => (
              <EducationCard key={item.school} item={item} />
            ))}
          </ol>
        </div>

        <aside>
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">Certifications</h2>
          <ul className="space-y-4">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-start gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold text-neutral-900 dark:text-white">{cert.name}</p>
                  <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
