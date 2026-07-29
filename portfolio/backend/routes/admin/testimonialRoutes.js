const express = require("express");
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  toggleTestimonialApproval
} = require("../../controllers/admin/testimonialController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", authenticateAdmin, requirePermission("testimonials", "view"), getTestimonials);
router.post("/", authenticateAdmin, requirePermission("testimonials", "create"), upload.single("profileImage"), createTestimonial);
router.patch("/:id", authenticateAdmin, requirePermission("testimonials", "edit"), upload.single("profileImage"), updateTestimonial);
router.delete("/:id", authenticateAdmin, requirePermission("testimonials", "delete"), deleteTestimonial);
router.patch("/:id/approve", authenticateAdmin, requirePermission("testimonials", "approve"), toggleTestimonialApproval);

module.exports = router;
