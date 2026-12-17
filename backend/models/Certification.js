const mongoose = require("mongoose");
const applyJsonTransform = require("./transform");

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true },
    issuer: { type: String, default: "" },
    year: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

applyJsonTransform(certificationSchema);
module.exports = mongoose.model("Certification", certificationSchema);
