"use client";

import CollectionManager from "@/components/CollectionManager";
import { PageHeader } from "@/components/ui";
import { logosResource } from "@/config/resources";

export default function LogosPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Logos" description="Add the tools, companies or clients you work with. They scroll beneath your photo on the home page." />
      <CollectionManager resource={logosResource} />
    </div>
  );
}
