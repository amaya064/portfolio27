const express = require("express");
const {
  listCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
} = require("../controllers/certificationController");
const requireAuth = require("../middleware/auth");

const router = express.Router();

router.get("/", listCertifications); // public
router.post("/", requireAuth, createCertification);
router.put("/:id", requireAuth, updateCertification);
router.delete("/:id", requireAuth, deleteCertification);

module.exports = router;
