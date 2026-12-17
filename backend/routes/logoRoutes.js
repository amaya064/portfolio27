const express = require("express");
const { listLogos, createLogo, updateLogo, deleteLogo } = require("../controllers/logoController");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.get("/", listLogos); // public
router.post("/", requireAuth, createLogo);
router.put("/:id", requireAuth, updateLogo);
router.delete("/:id", requireAuth, deleteLogo);

module.exports = router;
