const mongoose = require("mongoose");
const applyJsonTransform = require("./transform");

// One logo in the scrolling Logo Loop (e.g. a tool, company or client)
const logoSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    image: { type: String, default: "" }, // e.g. /api/media/<id>
    href: { type: String, default: "" }, // optional website link
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

applyJsonTransform(logoSchema);
module.exports = mongoose.model("Logo", logoSchema);
