const Profile = require("../models/Profile");

// Returns the single profile document, creating an empty one the first time.
async function getOrCreateProfile() {
  return Profile.findOneAndUpdate(
    { key: "main" },
    { $setOnInsert: { key: "main" } },
    { new: true, upsert: true }
  );
}

const TEXT_FIELDS = [
  "name", "role", "tagline", "intro", "location", "email",
  "phone", "availability", "photo", "resumeUrl",
];
const LIST_FIELDS = ["roles"];

// GET /api/profile
exports.getProfile = async (req, res) => {
  const profile = await getOrCreateProfile();
  res.json(profile);
};

// PUT /api/profile  (protected) - only the fields sent are changed
exports.updateProfile = async (req, res) => {
  const body = req.body || {};
  const update = {};

  for (const field of TEXT_FIELDS) {
    if (body[field] !== undefined) update[field] = String(body[field]).trim();
  }
  if (Array.isArray(body.photos)) {
    update.photos = body.photos.map((s) => String(s).trim()).filter(Boolean);
    update.photo = update.photos[0] || "";
  }
  for (const field of LIST_FIELDS) {
    if (Array.isArray(body[field])) update[field] = body[field].map((s) => String(s).trim()).filter(Boolean);
  }
  if (Array.isArray(body.stats)) {
    update.stats = body.stats
      .map((s) => ({ value: String(s.value || "").trim(), label: String(s.label || "").trim() }))
      .filter((s) => s.value || s.label);
  }
  if (body.socials) {
    if (body.socials.github !== undefined) update["socials.github"] = String(body.socials.github).trim();
    if (body.socials.linkedin !== undefined) update["socials.linkedin"] = String(body.socials.linkedin).trim();
  }
  if (body.about) {
    for (const key of ["paragraphs", "skills", "highlights"]) {
      if (Array.isArray(body.about[key])) {
        update[`about.${key}`] = body.about[key].map((s) => String(s).trim()).filter(Boolean);
      }
    }
  }

  const profile = await Profile.findOneAndUpdate(
    { key: "main" },
    { $set: update, $setOnInsert: { key: "main" } },
    { new: true, upsert: true, runValidators: true }
  );
  res.json(profile);
};

exports.getOrCreateProfile = getOrCreateProfile;
