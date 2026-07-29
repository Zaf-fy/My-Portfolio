const express = require("express");
const router = express.Router();
const { getAdminSettings, updateAdminSettings } = require("../../controllers/admin/settingsController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", authenticateAdmin, requirePermission("settings", "view"), getAdminSettings);
router.patch(
  "/",
  authenticateAdmin,
  requirePermission("settings", "edit"),
  upload.fields([
    { name: "logo", maxCount: 1 },
    { name: "favicon", maxCount: 1 }
  ]),
  updateAdminSettings
);

module.exports = router;
