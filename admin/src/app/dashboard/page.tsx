"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Button, Card, PageHeader } from "@/components/ui";
import { ArrowRightIcon, AwardIcon, ExternalIcon, FolderIcon, GradIcon, DocIcon, UserIcon } from "@/components/icons";
import { PORTFOLIO_URL } from "@/lib/api";

export default function OverviewPage() {
  const [counts, setCounts] = useState({ projects: 0, education: 0, certifications: 0 });
  const [name, setName] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    Promise.all([
      api<unknown[]>("/api/projects", { auth: false }),
      api<unknown[]>("/api/education", { auth: false }),
      api<unknown[]>("/api/certifications", { auth: false }),
      api<{ name: string }>("/api/profile", { auth: false }),
    ])
      .then(([projects, education, certifications, profile]) => {
        setCounts({ projects: projects.length, education: education.length, certifications: certifications.length });
        setName(profile.name);
      })
      .catch(() => undefined)
      .finally(() => setLoaded(true));
  }, []);

  const stats = [
    { label: "Projects", value: counts.projects, icon: FolderIcon },
    { label: "Education", value: counts.education, icon: GradIcon },
    { label: "Certifications", value: counts.certifications, icon: AwardIcon },
  ];

  const actions = [
    { href: "/dashboard/profile", title: "Profile & photo", text: "Name, roles, photo, contact details and stats.", icon: UserIcon },
    { href: "/dashboard/about", title: "About page", text: "Your bio, skills and highlights.", icon: DocIcon },
    { href: "/dashboard/projects", title: "Projects", text: "Add, edit or remove your work.", icon: FolderIcon },
    { href: "/dashboard/education", title: "Education", text: "Your schools, degrees and courses.", icon: GradIcon },
    { href: "/dashboard/certifications", title: "Certifications", text: "Courses and certificates you hold.", icon: AwardIcon },
  ];

  return (
    <div className="space-y-10">
      <PageHeader
        title={`Welcome${name ? `, ${name.split(" ")[0]}` : ""} 👋`}
        description="Every change you save here appears on your portfolio website. Pick a section below to get started."
        actions={
          <a href={PORTFOLIO_URL} target="_blank" rel="noopener noreferrer">
            <Button variant="secondary">
              View website <ExternalIcon className="h-4 w-4" />
            </Button>
          </a>
        }
      />

      <div className="grid gap-5 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl border border-neutral-200/80 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-neutral-500">{stat.label}</p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-neutral-700">
                  <Icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 text-4xl font-bold tracking-tight">{loaded ? stat.value : "–"}</p>
            </div>
          );
        })}
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold">Quick actions</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.href} href={action.href} className="group">
                <Card className="h-full transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-md">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex-1">
                      <h3 className="font-semibold">{action.title}</h3>
                      <p className="mt-1 text-sm text-neutral-500">{action.text}</p>
                    </div>
                    <ArrowRightIcon className="mt-1 h-5 w-5 text-neutral-300 transition group-hover:translate-x-1 group-hover:text-neutral-900" />
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
