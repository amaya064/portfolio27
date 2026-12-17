const mongoose = require("mongoose");
const applyJsonTransform = require("./transform");

// Uploaded images are stored in MongoDB, not on the server's disk.
// Hosting providers such as Render delete local files on every restart or redeploy,
// so this keeps your photos and project images safe.
const mediaSchema = new mongoose.Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
    originalName: { type: String, default: "" },
    size: { type: Number, default: 0 },
  },
  { timestamps: true }
);

applyJsonTransform(mediaSchema);
module.exports = mongoose.model("Media", mediaSchema);
