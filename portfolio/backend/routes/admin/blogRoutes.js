const express = require("express");
const router = express.Router();
const {
  getAdminBlogs,
  getAdminBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  updateBlogStatus
} = require("../../controllers/admin/blogController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", authenticateAdmin, requirePermission("blogs", "view"), getAdminBlogs);
router.get("/:id", authenticateAdmin, requirePermission("blogs", "view"), getAdminBlogById);
router.post("/", authenticateAdmin, requirePermission("blogs", "create"), upload.single("coverImage"), createBlog);
router.patch("/:id", authenticateAdmin, requirePermission("blogs", "edit"), upload.single("coverImage"), updateBlog);
router.delete("/:id", authenticateAdmin, requirePermission("blogs", "delete"), deleteBlog);
router.patch("/:id/status", authenticateAdmin, requirePermission("blogs", "publish"), updateBlogStatus);

module.exports = router;
