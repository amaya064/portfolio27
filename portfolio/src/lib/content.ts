// Loads the website content from the backend API (edited in the admin dashboard).
// If the API cannot be reached, the default content in src/data/portfolio.ts is shown.
import { connection } from "next/server";
import * as defaults from "@/data/portfolio";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export type Profile = typeof defaults.profile;
export type About = typeof defaults.aboutDetails;
export type Project = defaults.Project;
export type EducationItem = defaults.EducationItem;
export type Certification = { id?: string; name: string; issuer: string; year: string };
export type Logo = { id?: string; name: string; image: string; href?: string };

export type Content = {
  profile: Profile;
  about: About;
  projects: Project[];
  education: EducationItem[];
  certifications: Certification[];
  logos: Logo[];
};

export async function getContent(): Promise<Content> {
  // Mark pages as dynamic so content is read on each request (outside the try, so Next can handle it)
  await connection();
  try {
    // no-store: every page load shows the latest changes from the dashboard
    const response = await fetch(`${API_URL}/api/content`, { cache: "no-store" });
    if (!response.ok) throw new Error(`API responded with ${response.status}`);
    const data = await response.json();
    return {
      profile: data.profile,
      about: data.about,
      projects: data.projects,
      education: data.education,
      certifications: data.certifications,
      logos: data.logos ?? [],
    };
  } catch (error) {
    console.error("Could not load content from the API. Showing default content.", error);
    return {
      profile: defaults.profile,
      about: defaults.aboutDetails,
      projects: defaults.projects,
      education: defaults.education,
      certifications: defaults.certifications,
      logos: [],
    };
  }
}

// Turns an uploaded image path (/uploads/x.jpg) into a full address
export function assetUrl(path?: string): string {
  if (!path) return "";
  if (/^https?:\/\//.test(path)) return path;
  return `${API_URL}${path}`;
}
