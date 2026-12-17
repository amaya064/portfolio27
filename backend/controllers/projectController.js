const Project = require("../models/Project");

const sortOrder = { order: 1, createdAt: -1 };

// GET /api/projects
exports.listProjects = async (req, res) => {
  res.json(await Project.find().sort(sortOrder));
};

// POST /api/projects  (protected)
exports.createProject = async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
};

// PUT /api/projects/:id  (protected)
exports.updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
};

// DELETE /api/projects/:id  (protected)
exports.deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json({ message: "Project deleted" });
};
