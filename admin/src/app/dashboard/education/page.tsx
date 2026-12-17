"use client";

import CollectionManager from "@/components/CollectionManager";
import { PageHeader } from "@/components/ui";
import { educationResource } from "@/config/resources";

export default function EducationPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Education" description="Add, edit or delete your education history." />
      <CollectionManager resource={educationResource} />
    </div>
  );
}
