const express = require("express");
const router = express.Router();
const { getAdminProfile, updateAdminProfile } = require("../../controllers/admin/profileController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", authenticateAdmin, requirePermission("profile", "view"), getAdminProfile);
router.patch(
  "/",
  authenticateAdmin,
  requirePermission("profile", "edit"),
  upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "astralCharacterImage", maxCount: 1 },
    { name: "resume", maxCount: 1 }
  ]),
  updateAdminProfile
);

module.exports = router;
