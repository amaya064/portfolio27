import ProjectImage from "./ProjectImage";
import { ExternalLinkIcon } from "./icons";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/10 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:shadow-black/40">
      <div className="overflow-hidden rounded-2xl">
        <div className="transition duration-500 ease-out group-hover:scale-105">
          <ProjectImage src={project.image} alt={project.title} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold leading-snug tracking-tight text-neutral-900 dark:text-white">
            {project.title}
          </h3>
          <span className="shrink-0 rounded-full bg-neutral-900/5 px-3 py-1 text-xs font-medium text-neutral-600 dark:bg-white/10 dark:text-neutral-300">
            {project.year}
          </span>
        </div>

        <p className="mt-3 flex-1 leading-relaxed text-neutral-600 dark:text-neutral-400">{project.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-lg border border-neutral-200 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:text-neutral-300"
            >
              {tag}
            </li>
          ))}
        </ul>

        {(project.liveUrl || project.repoUrl) && (
          <div className="mt-6 flex items-center gap-6 border-t border-neutral-200 pt-5 text-sm font-semibold dark:border-neutral-800">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-900 transition hover:opacity-70 dark:text-white"
              >
                Live demo <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-neutral-500 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              >
                Source code <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}