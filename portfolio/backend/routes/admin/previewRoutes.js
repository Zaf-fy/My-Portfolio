const express = require("express");
const router = express.Router();
const { createDraftPreviewToken } = require("../../controllers/admin/previewController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");

router.post("/token", authenticateAdmin, createDraftPreviewToken);

module.exports = router;
