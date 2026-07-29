const express = require("express");
const router = express.Router();
const {
  getCertificates,
  createCertificate,
  updateCertificate,
  deleteCertificate
} = require("../../controllers/admin/certificateController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const requirePermission = require("../../middleware/permissionMiddleware");
const upload = require("../../middleware/uploadMiddleware");

router.get("/", authenticateAdmin, requirePermission("certificates", "view"), getCertificates);
router.post("/", authenticateAdmin, requirePermission("certificates", "create"), upload.single("certificateImage"), createCertificate);
router.patch("/:id", authenticateAdmin, requirePermission("certificates", "edit"), upload.single("certificateImage"), updateCertificate);
router.delete("/:id", authenticateAdmin, requirePermission("certificates", "delete"), deleteCertificate);

module.exports = router;
