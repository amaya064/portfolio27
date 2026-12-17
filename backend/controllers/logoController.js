const Logo = require("../models/Logo");

const sortOrder = { order: 1, createdAt: -1 };

// GET /api/logos
exports.listLogos = async (req, res) => {
  res.json(await Logo.find().sort(sortOrder));
};

// POST /api/logos  (protected)
exports.createLogo = async (req, res) => {
  const logo = await Logo.create(req.body);
  res.status(201).json(logo);
};

// PUT /api/logos/:id  (protected)
exports.updateLogo = async (req, res) => {
  const logo = await Logo.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!logo) return res.status(404).json({ message: "Logo not found" });
  res.json(logo);
};

// DELETE /api/logos/:id  (protected)
exports.deleteLogo = async (req, res) => {
  const logo = await Logo.findByIdAndDelete(req.params.id);
  if (!logo) return res.status(404).json({ message: "Logo not found" });
  res.json({ message: "Logo deleted" });
};
