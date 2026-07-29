const express = require("express");
const router = express.Router();
const {
  getAdminContacts,
  getContactById,
  updateContactStatus,
  updateContactNotes,
  replyContact,
  exportContactsCSV,
  deleteContact,
  bulkContactAction
} = require("../../controllers/admin/contactController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");

router.get("/", authenticateAdmin, requirePermission("contacts", "view"), getAdminContacts);
router.get("/export", authenticateAdmin, requirePermission("contacts", "export"), exportContactsCSV);
router.get("/:id", authenticateAdmin, requirePermission("contacts", "view"), getContactById);
router.patch("/:id/status", authenticateAdmin, requirePermission("contacts", "edit"), updateContactStatus);
router.patch("/:id/notes", authenticateAdmin, requirePermission("contacts", "edit"), updateContactNotes);
router.post("/:id/reply", authenticateAdmin, requirePermission("contacts", "edit"), replyContact);
router.post("/bulk", authenticateAdmin, requirePermission("contacts", "delete"), bulkContactAction);
router.delete("/:id", authenticateAdmin, requirePermission("contacts", "delete"), deleteContact);

module.exports = router;
