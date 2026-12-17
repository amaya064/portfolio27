"use client";

import AboutForm from "@/components/AboutForm";
import { PageHeader } from "@/components/ui";

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="About page" description="Your bio, skills and highlights." />
      <AboutForm />
    </div>
  );
}
