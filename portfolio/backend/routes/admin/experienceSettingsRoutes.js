const express = require("express");
const router = express.Router();
const {
  getExperienceSettings,
  updateExperienceSettings,
  resetExperienceSettings
} = require("../../controllers/admin/experienceSettingsController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("settings", "view"), getExperienceSettings);
router.patch("/", authenticateAdmin, requirePermission("settings", "edit"), updateExperienceSettings);
router.post("/reset", authenticateAdmin, requirePermission("settings", "edit"), resetExperienceSettings);

module.exports = router;
