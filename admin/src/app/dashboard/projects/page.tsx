"use client";

import CollectionManager from "@/components/CollectionManager";
import { PageHeader } from "@/components/ui";
import { projectsResource } from "@/config/resources";

export default function ProjectsPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Projects" description="Add, edit or delete the projects shown on your website." />
      <CollectionManager resource={projectsResource} />
    </div>
  );
}
