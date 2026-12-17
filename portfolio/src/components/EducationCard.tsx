import { GraduationIcon } from "./icons";
import type { EducationItem } from "@/data/portfolio";

export default function EducationCard({ item }: { item: EducationItem }) {
  return (
    <li className="relative pl-12">
      <span className="absolute left-0 top-1 flex h-9 w-9 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-white">
        <GraduationIcon className="h-4 w-4" />
      </span>

      <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{item.period}</p>
        <h3 className="mt-1 text-xl font-semibold text-neutral-900 dark:text-white">{item.degree}</h3>
        <p className="mt-1 text-neutral-700 dark:text-neutral-300">
          {item.school} · {item.location}
        </p>
        {item.details && (
          <p className="mt-3 leading-relaxed text-neutral-600 dark:text-neutral-400">{item.details}</p>
        )}
      </div>
    </li>
  );
}
