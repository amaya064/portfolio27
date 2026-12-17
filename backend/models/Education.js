const mongoose = require("mongoose");
const applyJsonTransform = require("./transform");

const educationSchema = new mongoose.Schema(
  {
    school: { type: String, required: [true, "School is required"], trim: true },
    degree: { type: String, default: "" },
    period: { type: String, default: "" },
    location: { type: String, default: "" },
    details: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

applyJsonTransform(educationSchema);
module.exports = mongoose.model("Education", educationSchema);
