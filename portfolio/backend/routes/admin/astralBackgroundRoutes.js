const express = require("express");
const router = express.Router();
const astralBackgroundController = require("../../controllers/admin/astralBackgroundController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const upload = require("../../middleware/uploadMiddleware");

// Protected Admin Routes
router.get("/astral-backgrounds", authenticateAdmin, astralBackgroundController.getAstralBackgrounds);
router.patch("/astral-backgrounds", authenticateAdmin, astralBackgroundController.updateAstralBackgrounds);
router.patch("/astral-backgrounds/:section", authenticateAdmin, astralBackgroundController.updateSectionBackground);

// Hero Composite Generation Endpoint (Standardised Multipart Field Name: "compositeImage")
router.post("/astral-hero-composite", authenticateAdmin, upload.single("compositeImage"), astralBackgroundController.uploadHeroCompositeImage);

// Background Asset Library Routes
router.get("/astral-background-assets", authenticateAdmin, astralBackgroundController.listBackgroundAssets);
router.post("/astral-background-assets", authenticateAdmin, upload.single("image"), astralBackgroundController.uploadBackgroundAsset);
router.delete("/astral-background-assets/:id", authenticateAdmin, astralBackgroundController.deleteBackgroundAsset);

module.exports = router;
