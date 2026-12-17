// Describes the three lists the dashboard manages (projects, education, certifications).
// To add a field to a list, add one line here. The form and table update automatically.

export type FieldType = "text" | "textarea" | "list" | "image" | "number";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  hint?: string;
  required?: boolean;
};

export type Resource = {
  endpoint: string; // API path, e.g. "projects"
  title: string; // page heading
  itemName: string; // e.g. "project"
  titleField: string; // shown as the main text in the list
  subtitleField?: string; // shown under the title
  fields: FieldDef[];
};

export const projectsResource: Resource = {
  endpoint: "projects",
  title: "Projects",
  itemName: "project",
  titleField: "title",
  subtitleField: "year",
  fields: [
    { name: "title", label: "Project title", type: "text", required: true },
    { name: "year", label: "Year", type: "text", hint: "e.g. 2026" },
    { name: "description", label: "Description", type: "textarea" },
    { name: "tags", label: "Technologies", type: "list", hint: "Separate with commas: Next.js, MongoDB, Tailwind" },
    { name: "image", label: "Project image", type: "image", hint: "Shown on the project card (JPG, PNG, WEBP or GIF, 5 MB max)" },
    { name: "liveUrl", label: "Live demo link", type: "text", hint: "Full web address, e.g. https://example.com" },
    { name: "repoUrl", label: "Source code link", type: "text", hint: "Full web address, e.g. https://github.com/you/project" },
    { name: "order", label: "Display order", type: "number", hint: "Lower numbers appear first" },
  ],
};

export const educationResource: Resource = {
  endpoint: "education",
  title: "Education",
  itemName: "education entry",
  titleField: "degree",
  subtitleField: "school",
  fields: [
    { name: "school", label: "School or university", type: "text", required: true },
    { name: "degree", label: "Degree or course", type: "text" },
    { name: "period", label: "Period", type: "text", hint: "e.g. 2021 – 2025" },
    { name: "location", label: "Location", type: "text" },
    { name: "details", label: "Details", type: "textarea" },
    { name: "order", label: "Display order", type: "number", hint: "Lower numbers appear first" },
  ],
};

export const certificationsResource: Resource = {
  endpoint: "certifications",
  title: "Certifications",
  itemName: "certification",
  titleField: "name",
  subtitleField: "issuer",
  fields: [
    { name: "name", label: "Certification name", type: "text", required: true },
    { name: "issuer", label: "Issuing organisation", type: "text" },
    { name: "year", label: "Year", type: "text" },
    { name: "order", label: "Display order", type: "number", hint: "Lower numbers appear first" },
  ],
};

export const logosResource: Resource = {
  endpoint: "logos",
  title: "Logos",
  itemName: "logo",
  titleField: "name",
  subtitleField: "href",
  fields: [
    { name: "name", label: "Name", type: "text", required: true, hint: "Shown beside the logo as its label" },
    { name: "image", label: "Logo image", type: "image", hint: "PNG with a transparent background looks best (JPG, PNG, WEBP or GIF, 5 MB max)" },
    { name: "href", label: "Website link (optional)", type: "text", hint: "Full address, e.g. https://example.com" },
    { name: "order", label: "Display order", type: "number", hint: "Lower numbers appear first" },
  ],
};
