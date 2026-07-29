const express = require("express");
const router = express.Router();
const { getDashboardSummary, getDashboardCharts } = require("../../controllers/admin/dashboardController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/summary", authenticateAdmin, requirePermission("dashboard", "view"), getDashboardSummary);
router.get("/charts", authenticateAdmin, requirePermission("dashboard", "view"), getDashboardCharts);

module.exports = router;
