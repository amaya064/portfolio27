const mongoose = require("mongoose");
const applyJsonTransform = require("./transform");

// One document holds everything shown on the Home and About pages.
const profileSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    name: { type: String, default: "" },
    role: { type: String, default: "" },
    roles: { type: [String], default: [] }, // rotating titles on the home page
    tagline: { type: String, default: "" },
    intro: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    availability: { type: String, default: "" },
    photo: { type: String, default: "" }, // first photo, kept for compatibility
    photos: { type: [String], default: [] }, // all profile photos, e.g. /api/media/<id>
    resumeUrl: { type: String, default: "" },
    socials: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    stats: {
      type: [{ value: String, label: String }],
      default: [],
    },
    about: {
      paragraphs: { type: [String], default: [] },
      skills: { type: [String], default: [] },
      highlights: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

applyJsonTransform(profileSchema);
module.exports = mongoose.model("Profile", profileSchema);
