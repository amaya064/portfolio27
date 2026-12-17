"use client";

import CollectionManager from "@/components/CollectionManager";
import { PageHeader } from "@/components/ui";
import { certificationsResource } from "@/config/resources";

export default function CertificationsPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Certifications" description="Add, edit or delete your certifications." />
      <CollectionManager resource={certificationsResource} />
    </div>
  );
}
