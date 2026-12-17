require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

const contentRoutes = require("./routes/contentRoutes");
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const projectRoutes = require("./routes/projectRoutes");
const educationRoutes = require("./routes/educationRoutes");
const certificationRoutes = require("./routes/certificationRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const logoRoutes = require("./routes/logoRoutes");

const app = express();

// Only the portfolio and admin websites listed in CLIENT_URLS may call this API
// Trailing slashes are removed so "https://site.vercel.app/" also matches
const allowedOrigins = (process.env.CLIENT_URLS || "http://localhost:3000,http://localhost:3001")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow tools like curl/Postman (no origin) and the listed websites
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      console.warn(`Blocked request from ${origin}. Add it to CLIENT_URLS if it should be allowed.`);
      return callback(null, false);
    },
  })
);
app.use(express.json({ limit: "1mb" }));

// Images uploaded before the MongoDB storage change (local files only)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/content", contentRoutes); // public, used by the portfolio
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/education", educationRoutes);
app.use("/api/certifications", certificationRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/media", mediaRoutes); // public: serves uploaded images
app.use("/api/logos", logoRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found" }));
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    // 0.0.0.0 lets hosting platforms (Render) reach the server; locally it is also fine
    app.listen(PORT, "0.0.0.0", () => console.log(`API running on port ${PORT}`));
  })
  .catch((error) => {
    console.error("Could not start the server:", error.message);
    process.exit(1);
  });
