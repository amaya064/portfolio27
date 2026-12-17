const Education = require("../models/Education");

const sortOrder = { order: 1, createdAt: -1 };

// GET /api/education
exports.listEducation = async (req, res) => {
  res.json(await Education.find().sort(sortOrder));
};

// POST /api/education  (protected)
exports.createEducation = async (req, res) => {
  const item = await Education.create(req.body);
  res.status(201).json(item);
};

// PUT /api/education/:id  (protected)
exports.updateEducation = async (req, res) => {
  const item = await Education.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) return res.status(404).json({ message: "Education entry not found" });
  res.json(item);
};

// DELETE /api/education/:id  (protected)
exports.deleteEducation = async (req, res) => {
  const item = await Education.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Education entry not found" });
  res.json({ message: "Education entry deleted" });
};
