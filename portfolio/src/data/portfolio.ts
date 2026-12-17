// ─────────────────────────────────────────────────────────────
//  YOUR PORTFOLIO CONTENT
//  Edit everything in this one file. All pages read from here.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Your Name",
  role: "Software Engineer",
  roles: ["Full-Stack Dev", "UI/UX Designer", "Mobile App Dev"], // rotate under "I'm a"
  tagline: "I design and build clean, reliable software for the web.",
  intro:
    "Hi, I'm a developer focused on building thoughtful, accessible and fast web applications. I care about clear design, solid engineering and writing code that others enjoy working with.",
  location: "Your City, Country",
  email: "you@example.com",
  phone: "+00 000 000 000",
  availability: "Open to new opportunities",
  photo: "/images/profile.jpg", // put your photo at public/images/profile.jpg
  photos: [] as string[], // several photos can rotate in the hero (set in the admin dashboard)
  resumeUrl: "#",
  socials: {
    github: "https://github.com/your-username",
    linkedin: "https://linkedin.com/in/your-username",
  },
  stats: [
    { value: "3+", label: "Years of experience" },
    { value: "20+", label: "Projects delivered" },
    { value: "10+", label: "Happy clients" },
  ],
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Education", href: "/education" },
  { label: "Contact Us", href: "/contact" },
];

export const aboutDetails = {
  paragraphs: [
    "I'm a software engineer who enjoys turning complex problems into simple, elegant user experiences. I work across the full stack, with a strong focus on frontend architecture and performance.",
    "My approach is simple: understand the problem, keep the design honest, and ship work that holds up over time. I value clear communication, measurable results and code that is easy to maintain.",
  ],
  skills: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Tailwind CSS",
    "PostgreSQL",
    "REST & GraphQL",
    "Git",
    "UI/UX Design",
  ],
  highlights: [
    "Responsive, accessible interfaces",
    "Performance-first web development",
    "Clean APIs and data modelling",
    "Collaborative, agile teamwork",
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  image?: string; // screenshot in public/images/projects/
  liveUrl?: string;
  repoUrl?: string;
  year: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    image: "/images/projects/project-one.jpg",
    description:
      "A short description of what this project does, the problem it solves, and your role in building it.",
    tags: ["Next.js", "TypeScript", "Tailwind"],
    liveUrl: "#",
    repoUrl: "#",
    year: "2026",
  },
  {
    title: "Project Two",
    image: "/images/projects/project-two.jpg",
    description:
      "Describe the outcome here: users served, performance improvements, or features you delivered.",
    tags: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "#",
    repoUrl: "#",
    year: "2025",
  },
  {
    title: "Project Three",
    image: "/images/projects/project-three.jpg",
    description:
      "Summarise a third project that shows a different side of your skills, such as design, data or APIs.",
    tags: ["TypeScript", "REST API", "Docker"],
    repoUrl: "#",
    year: "2025",
  },
  {
    title: "Project Four",
    image: "/images/projects/project-four.jpg",
    description:
      "Another project card. Keep descriptions short and focused on what you built and why it matters.",
    tags: ["Next.js", "Prisma", "Stripe"],
    liveUrl: "#",
    year: "2024",
  },
];

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  location: string;
  details?: string;
};

export const education: EducationItem[] = [
  {
    school: "Your University Name",
    degree: "BSc (Hons) in Computer Science",
    period: "2021 – 2025",
    location: "City, Country",
    details:
      "Relevant coursework: data structures, software engineering, databases, human-computer interaction.",
  },
  {
    school: "Your High School or College",
    degree: "Higher Secondary Education (Science Stream)",
    period: "2018 – 2020",
    location: "City, Country",
  },
];

export const certifications = [
  { name: "Certification Name", issuer: "Issuing Organisation", year: "2026" },
  { name: "Another Certification", issuer: "Issuing Organisation", year: "2025" },
];
