const express = require("express");
const router = express.Router();
const { getResumeAnalytics, exportResumeAnalytics } = require("../../controllers/admin/resumeAnalyticsController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("analytics", "view"), getResumeAnalytics);
router.get("/export", authenticateAdmin, requirePermission("analytics", "export"), exportResumeAnalytics);

module.exports = router;
