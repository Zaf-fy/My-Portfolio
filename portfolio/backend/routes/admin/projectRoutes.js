const express = require("express");
const router = express.Router();
const {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
  updateProjectStatus,
  toggleProjectFeatured,
  reorderProjects
} = require("../../controllers/admin/projectController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", authenticateAdmin, requirePermission("projects", "view"), getProjects);
router.get("/:id", authenticateAdmin, requirePermission("projects", "view"), getProjectById);
router.post(
  "/",
  authenticateAdmin,
  requirePermission("projects", "create"),
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "screenshots", maxCount: 10 }
  ]),
  createProject
);
router.patch(
  "/:id",
  authenticateAdmin,
  requirePermission("projects", "edit"),
  upload.fields([
    { name: "coverImage", maxCount: 1 },
    { name: "screenshots", maxCount: 10 }
  ]),
  updateProject
);
router.delete("/:id", authenticateAdmin, requirePermission("projects", "delete"), deleteProject);
router.patch("/:id/status", authenticateAdmin, requirePermission("projects", "publish"), updateProjectStatus);
router.patch("/:id/featured", authenticateAdmin, requirePermission("projects", "edit"), toggleProjectFeatured);
router.patch("/reorder", authenticateAdmin, requirePermission("projects", "edit"), reorderProjects);

module.exports = router;
