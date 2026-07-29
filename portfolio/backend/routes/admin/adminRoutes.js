const express = require("express");
const router = express.Router();
const {
  getAdmins,
  createAdminAccount,
  updateAdminAccount,
  toggleAdminStatus,
  resetAdminPassword,
  deleteAdminAccount
} = require("../../controllers/admin/adminController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requireRole = require("../../middleware/roleMiddleware");

router.get("/", authenticateAdmin, requireRole("super_admin"), getAdmins);
router.post("/", authenticateAdmin, requireRole("super_admin"), createAdminAccount);
router.patch("/:id", authenticateAdmin, requireRole("super_admin"), updateAdminAccount);
router.patch("/:id/status", authenticateAdmin, requireRole("super_admin"), toggleAdminStatus);
router.post("/:id/reset-password", authenticateAdmin, requireRole("super_admin"), resetAdminPassword);
router.delete("/:id", authenticateAdmin, requireRole("super_admin"), deleteAdminAccount);

module.exports = router;
