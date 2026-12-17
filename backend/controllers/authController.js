const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

// POST /api/auth/login
exports.login = async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const admin = await Admin.findOne({ email });
  const valid = admin && (await bcrypt.compare(password, admin.passwordHash));
  if (!valid) {
    return res.status(401).json({ message: "Wrong email or password" });
  }

  const token = jwt.sign({ id: admin.id, email: admin.email }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
  res.json({ token, admin: { email: admin.email } });
};

// GET /api/auth/me  (protected) - lets the dashboard check a saved login
exports.me = (req, res) => {
  res.json({ admin: { email: req.admin.email } });
};
