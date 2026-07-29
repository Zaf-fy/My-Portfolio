const express = require("express");
const router = express.Router();
const {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation
} = require("../../controllers/admin/educationController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("education", "view"), getEducation);
router.post("/", authenticateAdmin, requirePermission("education", "create"), createEducation);
router.patch("/:id", authenticateAdmin, requirePermission("education", "edit"), updateEducation);
router.delete("/:id", authenticateAdmin, requirePermission("education", "delete"), deleteEducation);

module.exports = router;
