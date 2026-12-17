import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const { projects } = await getContent();
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        description="A selection of work I'm proud of, from product launches to internal tools and experiments."
      />
      <section className="mx-auto grid max-w-[1700px] gap-6 px-4 md:px-8 pb-20 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>
    </>
  );
}
