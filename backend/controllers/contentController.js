const Project = require("../models/Project");
const Education = require("../models/Education");
const Certification = require("../models/Certification");
const Logo = require("../models/Logo");
const { getOrCreateProfile } = require("./profileController");

// GET /api/content  (public) - everything the portfolio website needs in one request
exports.getContent = async (req, res) => {
  const [profile, projects, education, certifications, logos] = await Promise.all([
    getOrCreateProfile(),
    Project.find().sort({ order: 1, createdAt: -1 }),
    Education.find().sort({ order: 1, createdAt: -1 }),
    Certification.find().sort({ order: 1, createdAt: -1 }),
    Logo.find().sort({ order: 1, createdAt: -1 }),
  ]);

  const data = profile.toJSON();
  res.json({
    profile: {
      name: data.name,
      role: data.role,
      roles: data.roles,
      tagline: data.tagline,
      intro: data.intro,
      location: data.location,
      email: data.email,
      phone: data.phone,
      availability: data.availability,
      photo: data.photo,
      photos: data.photos,
      resumeUrl: data.resumeUrl,
      socials: data.socials,
      stats: data.stats,
    },
    about: data.about,
    projects,
    education,
    certifications,
    logos,
  });
};
