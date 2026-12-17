"use client";

import ProfileForm from "@/components/ProfileForm";
import { PageHeader } from "@/components/ui";

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Profile & photo" description="Update your name, roles, photo, contact details and stats." />
      <ProfileForm />
    </div>
  );
}
