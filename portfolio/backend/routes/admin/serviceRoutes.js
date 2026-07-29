const express = require("express");
const router = express.Router();
const {
  getServices,
  createService,
  updateService,
  deleteService
} = require("../../controllers/admin/serviceController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("services", "view"), getServices);
router.post("/", authenticateAdmin, requirePermission("services", "create"), createService);
router.patch("/:id", authenticateAdmin, requirePermission("services", "edit"), updateService);
router.delete("/:id", authenticateAdmin, requirePermission("services", "delete"), deleteService);

module.exports = router;
