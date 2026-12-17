const Media = require("../models/Media");

// POST /api/upload  (protected) - field name: "file"
// Saves the image in MongoDB and returns its address, e.g. /api/media/<id>
exports.uploadImage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "Please choose an image to upload" });
  }

  const media = await Media.create({
    data: req.file.buffer,
    contentType: req.file.mimetype,
    originalName: req.file.originalname,
    size: req.file.size,
  });

  res.status(201).json({ url: `/api/media/${media.id}` });
};
