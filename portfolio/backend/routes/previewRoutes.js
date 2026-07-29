const express = require("express");
const router = express.Router();
const { getDraftPreviewContent } = require("../controllers/admin/previewController");

router.get("/:type/:identifier", getDraftPreviewContent);

module.exports = router;
