// Run once with: npm run seed
// Creates the admin account from .env and fills the database with starter content.
require("dotenv").config();

const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");
const Profile = require("./models/Profile");
const Project = require("./models/Project");
const Education = require("./models/Education");
const Certification = require("./models/Certification");

async function seed() {
  await connectDB();

  // 1. Admin account
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env");

  // Creates the admin, or updates its password to match ADMIN_PASSWORD in .env
  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.findOneAndUpdate({ email }, { email, passwordHash }, { upsert: true, new: true });
  console.log(`Admin ready: ${email} (password taken from ADMIN_PASSWORD in .env)`);

  // 2. Starter profile (only if empty)
  const profile = await Profile.findOne({ key: "main" });
  if (!profile) {
    await Profile.create({
      key: "main",
      name: "Your Name",
      role: "Software Engineer",
      roles: ["Full-Stack Dev", "UI/UX Designer", "Mobile App Dev"],
      tagline: "I design and build clean, reliable software for the web.",
      intro:
        "Hi, I'm a developer focused on building thoughtful, accessible and fast web applications.",
      location: "Your City, Country",
      email: "you@example.com",
      phone: "+00 000 000 000",
      availability: "Open to new opportunities",
      photo: "",
      resumeUrl: "#",
      socials: { github: "https://github.com/your-username", linkedin: "https://linkedin.com/in/your-username" },
      stats: [
        { value: "3+", label: "Years of experience" },
        { value: "20+", label: "Projects delivered" },
        { value: "10+", label: "Happy clients" },
      ],
      about: {
        paragraphs: [
          "I'm a software engineer who enjoys turning complex problems into simple, elegant user experiences.",
          "My approach is simple: understand the problem, keep the design honest, and ship work that holds up over time.",
        ],
        skills: ["TypeScript", "React", "Next.js", "Node.js", "Tailwind CSS", "MongoDB"],
        highlights: ["Responsive, accessible interfaces", "Performance-first web development", "Clean APIs and data modelling"],
      },
    });
    console.log("Starter profile created");
  }

  // 3. Starter projects, education and certifications (only if empty)
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      { title: "Project One", description: "Describe what this project does and your role in it.", tags: ["Next.js", "TypeScript"], liveUrl: "#", repoUrl: "#", year: "2026", order: 1 },
      { title: "Project Two", description: "Describe the outcome: users served, improvements, features.", tags: ["React", "Node.js", "MongoDB"], liveUrl: "#", repoUrl: "#", year: "2025", order: 2 },
    ]);
    console.log("Starter projects created");
  }
  if ((await Education.countDocuments()) === 0) {
    await Education.insertMany([
      { school: "Your University Name", degree: "BSc (Hons) in Computer Science", period: "2021 – 2025", location: "City, Country", details: "Relevant coursework: data structures, software engineering, databases.", order: 1 },
    ]);
    console.log("Starter education created");
  }
  if ((await Certification.countDocuments()) === 0) {
    await Certification.insertMany([
      { name: "Certification Name", issuer: "Issuing Organisation", year: "2026", order: 1 },
    ]);
    console.log("Starter certifications created");
  }

  console.log("Seeding finished. You can now start the server with: npm run dev");
}

seed()
  .catch((error) => {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
