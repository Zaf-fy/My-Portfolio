const express = require("express");
const router = express.Router();
const {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  toggleSkillStatus,
  reorderSkills
} = require("../../controllers/admin/skillController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("skills", "view"), getSkills);
router.post("/", authenticateAdmin, requirePermission("skills", "create"), createSkill);
router.patch("/reorder", authenticateAdmin, requirePermission("skills", "edit"), reorderSkills);
router.patch("/:id", authenticateAdmin, requirePermission("skills", "edit"), updateSkill);
router.delete("/:id", authenticateAdmin, requirePermission("skills", "delete"), deleteSkill);
router.patch("/:id/status", authenticateAdmin, requirePermission("skills", "edit"), toggleSkillStatus);

module.exports = router;
