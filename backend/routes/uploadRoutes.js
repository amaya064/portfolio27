const express = require("express");
const upload = require("../middleware/upload");
const requireAuth = require("../middleware/auth");
const { uploadImage } = require("../controllers/uploadController");

const router = express.Router();

// Admin only. The image is sent in a form field called "file".
router.post("/", requireAuth, upload.single("file"), uploadImage);

module.exports = router;
