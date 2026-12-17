const mongoose = require("mongoose");
const applyJsonTransform = require("./transform");

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true },
    description: { type: String, default: "" },
    tags: { type: [String], default: [] },
    image: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    repoUrl: { type: String, default: "" },
    year: { type: String, default: "" },
    order: { type: Number, default: 0 }, // lower numbers appear first
  },
  { timestamps: true }
);

applyJsonTransform(projectSchema);
module.exports = mongoose.model("Project", projectSchema);
