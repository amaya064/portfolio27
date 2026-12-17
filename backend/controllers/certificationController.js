const Certification = require("../models/Certification");

const sortOrder = { order: 1, createdAt: -1 };

// GET /api/certifications
exports.listCertifications = async (req, res) => {
  res.json(await Certification.find().sort(sortOrder));
};

// POST /api/certifications  (protected)
exports.createCertification = async (req, res) => {
  const item = await Certification.create(req.body);
  res.status(201).json(item);
};

// PUT /api/certifications/:id  (protected)
exports.updateCertification = async (req, res) => {
  const item = await Certification.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) return res.status(404).json({ message: "Certification not found" });
  res.json(item);
};

// DELETE /api/certifications/:id  (protected)
exports.deleteCertification = async (req, res) => {
  const item = await Certification.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Certification not found" });
  res.json({ message: "Certification deleted" });
};
