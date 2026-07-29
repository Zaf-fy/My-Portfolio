const express = require("express");
const router = express.Router();
const {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience
} = require("../../controllers/admin/experienceController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("experiences", "view"), getExperiences);
router.post("/", authenticateAdmin, requirePermission("experiences", "create"), createExperience);
router.patch("/:id", authenticateAdmin, requirePermission("experiences", "edit"), updateExperience);
router.delete("/:id", authenticateAdmin, requirePermission("experiences", "delete"), deleteExperience);

module.exports = router;
