const express = require("express");
const { getMedia } = require("../controllers/mediaController");

const router = express.Router();

router.get("/:id", getMedia); // public

module.exports = router;
