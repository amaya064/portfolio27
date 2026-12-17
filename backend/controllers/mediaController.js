const Media = require("../models/Media");

// GET /api/media/:id  (public) - serves an uploaded image
exports.getMedia = async (req, res) => {
  const media = await Media.findById(req.params.id);
  if (!media) return res.status(404).json({ message: "Image not found" });

  res.set("Content-Type", media.contentType);
  // Each image has its own id, so it never changes and can be cached for a long time
  res.set("Cache-Control", "public, max-age=31536000, immutable");
  res.send(media.data);
};
