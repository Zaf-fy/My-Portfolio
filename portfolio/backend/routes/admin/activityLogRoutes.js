const express = require("express");
const router = express.Router();
const { getActivityLogs, clearOldActivityLogs } = require("../../controllers/admin/activityLogController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const requireRole = require("../../middleware/roleMiddleware");

router.get("/", authenticateAdmin, requirePermission("activityLogs", "view"), getActivityLogs);
router.delete("/clear", authenticateAdmin, requireRole("super_admin"), clearOldActivityLogs);

module.exports = router;
