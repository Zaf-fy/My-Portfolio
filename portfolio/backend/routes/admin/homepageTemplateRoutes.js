const express = require("express");
const router = express.Router();
const {
  getAdminHomepageTemplate,
  updateHomepageTemplateDraft,
  publishHomepageTemplate,
  restoreHomepageTemplate,
  createPreviewToken
} = require("../../controllers/admin/homepageTemplateController");

const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get(
  "/",
  authenticateAdmin,
  requirePermission("settings", "view"),
  getAdminHomepageTemplate
);

router.patch(
  "/draft",
  authenticateAdmin,
  requirePermission("settings", "edit"),
  updateHomepageTemplateDraft
);

router.post(
  "/publish",
  authenticateAdmin,
  requirePermission("settings", "publishHomepageTemplate"),
  publishHomepageTemplate
);

router.post(
  "/restore",
  authenticateAdmin,
  requirePermission("settings", "publishHomepageTemplate"),
  restoreHomepageTemplate
);

router.post(
  "/preview-token",
  authenticateAdmin,
  requirePermission("settings", "view"),
  createPreviewToken
);

module.exports = router;
