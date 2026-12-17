const express = require("express");
const { getContent } = require("../controllers/contentController");

const router = express.Router();

// Public: used by the portfolio website
router.get("/", getContent);

module.exports = router;
