const express = require("express");
const router = express.Router();
const {
  getAnalyticsSummary,
  getAnalyticsTraffic,
  getAnalyticsProjects,
  getAnalyticsDevices
} = require("../../controllers/admin/analyticsController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/summary", authenticateAdmin, requirePermission("analytics", "view"), getAnalyticsSummary);
router.get("/traffic", authenticateAdmin, requirePermission("analytics", "view"), getAnalyticsTraffic);
router.get("/projects", authenticateAdmin, requirePermission("analytics", "view"), getAnalyticsProjects);
router.get("/devices", authenticateAdmin, requirePermission("analytics", "view"), getAnalyticsDevices);

module.exports = router;
