const SiteSetting = require("../../models/SiteSetting");
const AstralBackgroundAsset = require("../../models/AstralBackgroundAsset");
const { uploadFileToCloudinary } = require("../../services/cloudinaryService");

// Default recommended section background mappings for Astral Realm
const DEFAULT_BACKGROUND_MAPPINGS = {
  hero: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.45,
    overlayColour: "#050515",
    brightness: 0.85,
    saturation: 1.15,
    blur: 0,
    parallaxStrength: 10,
    animationType: "stars-float",
    animationSpeed: "normal",
    imageFit: "cover"
  },
  about: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.50,
    overlayColour: "#060618",
    brightness: 0.80,
    saturation: 1.1,
    blur: 0,
    parallaxStrength: 8,
    animationType: "nebula-glow",
    animationSpeed: "slow",
    imageFit: "cover"
  },
  abilities: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.40,
    overlayColour: "#040511",
    brightness: 0.90,
    saturation: 1.2,
    blur: 0,
    parallaxStrength: 6,
    animationType: "shimmer-shift",
    animationSpeed: "fast",
    imageFit: "cover"
  },
  projects: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.45,
    overlayColour: "#050616",
    brightness: 0.82,
    saturation: 1.1,
    blur: 0,
    parallaxStrength: 8,
    animationType: "aurora-drift",
    animationSpeed: "normal",
    imageFit: "cover"
  },
  journey: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.50,
    overlayColour: "#040414",
    brightness: 0.75,
    saturation: 1.05,
    blur: 0,
    parallaxStrength: 10,
    animationType: "slow-zoom",
    animationSpeed: "slow",
    imageFit: "cover"
  },
  achievements: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.42,
    overlayColour: "#060515",
    brightness: 0.88,
    saturation: 1.15,
    blur: 0,
    parallaxStrength: 6,
    animationType: "runes-pulse",
    animationSpeed: "normal",
    imageFit: "cover"
  },
  constellation: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.48,
    overlayColour: "#030412",
    brightness: 0.85,
    saturation: 1.2,
    blur: 0,
    parallaxStrength: 12,
    animationType: "stars-float",
    animationSpeed: "slow",
    imageFit: "cover"
  },
  contact: {
    enabled: true,
    desktopImageUrl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=2000&auto=format&fit=crop",
    mobileImageUrl: "",
    overlayOpacity: 0.40,
    overlayColour: "#040511",
    brightness: 0.78,
    saturation: 1,
    blur: 0,
    parallaxStrength: 4,
    animationType: "portal-pulse",
    animationSpeed: "slow",
    imageFit: "cover"
  }
};

/**
 * Helper to construct unified portal response object
 */
const buildPortalResponse = (settings) => {
  return {
    astralHeroPortalEnabled: Boolean(settings.astralHeroPortalEnabled),
    astralHeroPortalFrameUrl: settings.astralHeroPortalFrameUrl || "",
    astralHeroPortalFramePublicId: settings.astralHeroPortalFramePublicId || "",
    astralHeroPortalFrameName: settings.astralHeroPortalFrameName || "",
    astralHeroPortalScale: settings.astralHeroPortalScale ?? 1.20,
    astralHeroPortalX: settings.astralHeroPortalX ?? 50,
    astralHeroPortalY: settings.astralHeroPortalY ?? 46,
    astralHeroPortalOpacity: settings.astralHeroPortalOpacity ?? 1,
    astralHeroPortalRotation: settings.astralHeroPortalRotation ?? 0,
    astralHeroPortalBlendMode: settings.astralHeroPortalBlendMode || "normal",
    astralHeroPortalGlowEnabled: settings.astralHeroPortalGlowEnabled !== false,
    astralHeroCharacterScale: settings.astralHeroCharacterScale ?? 1.12,
    astralHeroCharacterX: settings.astralHeroCharacterX ?? 50,
    astralHeroCharacterY: settings.astralHeroCharacterY ?? 50,

    // Composite Portrait Response
    astralHeroCompositeEnabled: Boolean(settings.astralHeroCompositeEnabled),
    astralHeroCompositeImageUrl: settings.astralHeroCompositeImageUrl || "",
    astralHeroCompositeImagePublicId: settings.astralHeroCompositeImagePublicId || "",
    astralHeroCompositeImageWidth: settings.astralHeroCompositeImageWidth ?? 1600,
    astralHeroCompositeImageHeight: settings.astralHeroCompositeImageHeight ?? 1600,
    astralHeroCompositeGeneratedAt: settings.astralHeroCompositeGeneratedAt || null,
    astralHeroComposerCanvasWidth: settings.astralHeroComposerCanvasWidth ?? 1600,
    astralHeroComposerCanvasHeight: settings.astralHeroComposerCanvasHeight ?? 1600,
    astralHeroComposerPortalX: settings.astralHeroComposerPortalX ?? 800,
    astralHeroComposerPortalY: settings.astralHeroComposerPortalY ?? 720,
    astralHeroComposerPortalScale: settings.astralHeroComposerPortalScale ?? 1.0,
    astralHeroComposerPortalRotation: settings.astralHeroComposerPortalRotation ?? 0,
    astralHeroComposerPortalOpacity: settings.astralHeroComposerPortalOpacity ?? 1.0,
    astralHeroComposerCharacterX: settings.astralHeroComposerCharacterX ?? 800,
    astralHeroComposerCharacterY: settings.astralHeroComposerCharacterY ?? 920,
    astralHeroComposerCharacterScale: settings.astralHeroComposerCharacterScale ?? 1.0
  };
};

/**
 * Helper to set no-cache headers for Admin GET responses
 */
const setNoCacheHeaders = (res) => {
  res.set({
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    "Pragma": "no-cache",
    "Expires": "0",
    "Surrogate-Control": "no-store"
  });
};

/**
 * Get all Astral section background settings (Admin)
 */
exports.getAstralBackgrounds = async (req, res) => {
  try {
    setNoCacheHeaders(res);

    let settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
    if (!settings) {
      settings = await SiteSetting.create({ settingKey: "main-settings" });
      settings = settings.toObject();
    }

    const astralBg = settings.astralBackgrounds || {};
    const mergedBackgrounds = {};

    const sections = ["hero", "about", "abilities", "projects", "journey", "achievements", "constellation", "contact"];
    sections.forEach((sec) => {
      mergedBackgrounds[sec] = {
        ...DEFAULT_BACKGROUND_MAPPINGS[sec],
        ...(astralBg[sec] || {})
      };
    });

    const isCloudEnabled = settings.astralCloudTransitionEnabled !== false;
    const isRegionArrivalEnabled = settings.astralRegionArrivalEnabled !== false;
    mergedBackgrounds.cloudTransitionEnabled = isCloudEnabled;
    mergedBackgrounds.astralCloudTransitionEnabled = isCloudEnabled;
    mergedBackgrounds.regionArrivalEnabled = isRegionArrivalEnabled;
    mergedBackgrounds.astralRegionArrivalEnabled = isRegionArrivalEnabled;

    // Attach Hero Portal Settings & Composite Fields
    Object.assign(mergedBackgrounds, buildPortalResponse(settings));

    return res.status(200).json({
      success: true,
      data: mergedBackgrounds
    });
  } catch (error) {
    console.error("Error fetching Astral backgrounds:", error);
    return res.status(500).json({
      success: false,
      message: "Server error fetching Astral section backgrounds."
    });
  }
};

/**
 * Save / Update multiple section backgrounds & portal settings (Admin)
 */
exports.updateAstralBackgrounds = async (req, res) => {
  try {
    setNoCacheHeaders(res);

    const {
      astralBackgrounds,
      cloudTransitionEnabled,
      astralCloudTransitionEnabled,
      regionArrivalEnabled,
      astralRegionArrivalEnabled
    } = req.body;

    const $set = {};

    if (astralBackgrounds && typeof astralBackgrounds === "object") {
      const sections = ["hero", "about", "abilities", "projects", "journey", "achievements", "constellation", "contact"];
      sections.forEach((sec) => {
        if (astralBackgrounds[sec]) {
          $set[`astralBackgrounds.${sec}`] = {
            ...DEFAULT_BACKGROUND_MAPPINGS[sec],
            ...astralBackgrounds[sec]
          };
        }
      });
    }

    // Cloud Transition Enabled
    let transitionVal = undefined;
    if (typeof cloudTransitionEnabled === "boolean") {
      transitionVal = cloudTransitionEnabled;
    } else if (typeof astralCloudTransitionEnabled === "boolean") {
      transitionVal = astralCloudTransitionEnabled;
    } else if (astralBackgrounds && typeof astralBackgrounds.cloudTransitionEnabled === "boolean") {
      transitionVal = astralBackgrounds.cloudTransitionEnabled;
    }
    if (transitionVal !== undefined) {
      $set.astralCloudTransitionEnabled = Boolean(transitionVal);
    }

    // Region Arrival Enabled
    let regionArrivalVal = undefined;
    if (typeof regionArrivalEnabled === "boolean") {
      regionArrivalVal = regionArrivalEnabled;
    } else if (typeof astralRegionArrivalEnabled === "boolean") {
      regionArrivalVal = astralRegionArrivalEnabled;
    } else if (astralBackgrounds && typeof astralBackgrounds.regionArrivalEnabled === "boolean") {
      regionArrivalVal = astralBackgrounds.regionArrivalEnabled;
    }
    if (regionArrivalVal !== undefined) {
      $set.astralRegionArrivalEnabled = Boolean(regionArrivalVal);
    }

    // Hero Portal Boolean fields with explicit property checks
    if (Object.prototype.hasOwnProperty.call(req.body, "astralHeroPortalEnabled")) {
      $set.astralHeroPortalEnabled = Boolean(req.body.astralHeroPortalEnabled);
    } else if (astralBackgrounds && Object.prototype.hasOwnProperty.call(astralBackgrounds, "astralHeroPortalEnabled")) {
      $set.astralHeroPortalEnabled = Boolean(astralBackgrounds.astralHeroPortalEnabled);
    }

    if (Object.prototype.hasOwnProperty.call(req.body, "astralHeroPortalGlowEnabled")) {
      $set.astralHeroPortalGlowEnabled = Boolean(req.body.astralHeroPortalGlowEnabled);
    } else if (astralBackgrounds && Object.prototype.hasOwnProperty.call(astralBackgrounds, "astralHeroPortalGlowEnabled")) {
      $set.astralHeroPortalGlowEnabled = Boolean(astralBackgrounds.astralHeroPortalGlowEnabled);
    }

    // String fields
    const stringFields = ["astralHeroPortalFrameUrl", "astralHeroPortalFramePublicId", "astralHeroPortalFrameName"];
    stringFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        $set[field] = String(req.body[field] || "");
      } else if (astralBackgrounds && Object.prototype.hasOwnProperty.call(astralBackgrounds, field)) {
        $set[field] = String(astralBackgrounds[field] || "");
      }
    });

    // Numeric fields
    const numericFields = [
      "astralHeroPortalScale",
      "astralHeroPortalX",
      "astralHeroPortalY",
      "astralHeroPortalOpacity",
      "astralHeroPortalRotation",
      "astralHeroCharacterScale",
      "astralHeroCharacterX",
      "astralHeroCharacterY"
    ];
    numericFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        $set[field] = Number(req.body[field]);
      } else if (astralBackgrounds && Object.prototype.hasOwnProperty.call(astralBackgrounds, field)) {
        $set[field] = Number(astralBackgrounds[field]);
      }
    });

    // Blend Mode
    if (Object.prototype.hasOwnProperty.call(req.body, "astralHeroPortalBlendMode")) {
      $set.astralHeroPortalBlendMode = req.body.astralHeroPortalBlendMode === "screen" ? "screen" : "normal";
    } else if (astralBackgrounds && Object.prototype.hasOwnProperty.call(astralBackgrounds, "astralHeroPortalBlendMode")) {
      $set.astralHeroPortalBlendMode = astralBackgrounds.astralHeroPortalBlendMode === "screen" ? "screen" : "normal";
    }

    // Composite Portrait Fields
    if (Object.prototype.hasOwnProperty.call(req.body, "astralHeroCompositeEnabled")) {
      $set.astralHeroCompositeEnabled = Boolean(req.body.astralHeroCompositeEnabled);
    }
    const compositeStringFields = ["astralHeroCompositeImageUrl", "astralHeroCompositeImagePublicId"];
    compositeStringFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        $set[field] = String(req.body[field] || "");
      }
    });
    const composerNumericFields = [
      "astralHeroCompositeImageWidth",
      "astralHeroCompositeImageHeight",
      "astralHeroComposerCanvasWidth",
      "astralHeroComposerCanvasHeight",
      "astralHeroComposerPortalX",
      "astralHeroComposerPortalY",
      "astralHeroComposerPortalScale",
      "astralHeroComposerPortalRotation",
      "astralHeroComposerPortalOpacity",
      "astralHeroComposerCharacterX",
      "astralHeroComposerCharacterY",
      "astralHeroComposerCharacterScale"
    ];
    composerNumericFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        $set[field] = Number(req.body[field]);
      }
    });

    // Atomic update in MongoDB to ensure zero state desynchronization
    const settings = await SiteSetting.findOneAndUpdate(
      { settingKey: "main-settings" },
      { $set },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    const isCloudEnabled = settings.astralCloudTransitionEnabled !== false;
    const isRegionArrivalEnabled = settings.astralRegionArrivalEnabled !== false;

    const responseData = {
      ...settings.astralBackgrounds,
      cloudTransitionEnabled: isCloudEnabled,
      astralCloudTransitionEnabled: isCloudEnabled,
      regionArrivalEnabled: isRegionArrivalEnabled,
      astralRegionArrivalEnabled: isRegionArrivalEnabled,
      ...buildPortalResponse(settings)
    };

    return res.status(200).json({
      success: true,
      message: "Astral section backgrounds & Hero Portal settings saved successfully.",
      data: responseData
    });
  } catch (error) {
    console.error("Error updating Astral backgrounds:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update Astral background settings."
    });
  }
};

/**
 * Upload Generated Astral Hero Composite Image
 */
exports.uploadHeroCompositeImage = async (req, res) => {
  try {
    setNoCacheHeaders(res);

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No composite image file was received. Expected multipart field: compositeImage."
      });
    }

    if (!req.file.buffer || req.file.buffer.length === 0) {
      return res.status(400).json({
        success: false,
        message: "The uploaded composite image file is empty."
      });
    }

    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/astral_composites", "image");
    if (!uploadResult?.url) {
      throw new Error("The media provider did not return a composite image URL.");
    }

    const imageUrl = uploadResult.url;
    const publicId = uploadResult.publicId;

    const $set = {
      astralHeroCompositeEnabled: true,
      astralHeroCompositeImageUrl: imageUrl,
      astralHeroCompositeImagePublicId: publicId,
      astralHeroCompositeGeneratedAt: new Date()
    };

    // Store composer transform values
    const composerFields = [
      "astralHeroComposerCanvasWidth",
      "astralHeroComposerCanvasHeight",
      "astralHeroComposerPortalX",
      "astralHeroComposerPortalY",
      "astralHeroComposerPortalScale",
      "astralHeroComposerPortalRotation",
      "astralHeroComposerPortalOpacity",
      "astralHeroComposerCharacterX",
      "astralHeroComposerCharacterY",
      "astralHeroComposerCharacterScale"
    ];
    composerFields.forEach((field) => {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        $set[field] = Number(req.body[field]);
      }
    });

    const settings = await SiteSetting.findOneAndUpdate(
      { settingKey: "main-settings" },
      { $set },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    const isCloudEnabled = settings.astralCloudTransitionEnabled !== false;
    const isRegionArrivalEnabled = settings.astralRegionArrivalEnabled !== false;

    const responseData = {
      ...settings.astralBackgrounds,
      cloudTransitionEnabled: isCloudEnabled,
      astralCloudTransitionEnabled: isCloudEnabled,
      regionArrivalEnabled: isRegionArrivalEnabled,
      astralRegionArrivalEnabled: isRegionArrivalEnabled,
      ...buildPortalResponse(settings)
    };

    return res.status(200).json({
      success: true,
      message: "Hero Portrait composite generated and uploaded successfully.",
      data: responseData
    });
  } catch (error) {
    console.error("Error uploading Hero composite image:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to upload Hero composite image."
    });
  }
};

/**
 * Save / Update single section background
 */
exports.updateSectionBackground = async (req, res) => {
  try {
    setNoCacheHeaders(res);
    const { section } = req.params;
    const sectionConfig = req.body;

    if (!DEFAULT_BACKGROUND_MAPPINGS[section]) {
      return res.status(400).json({
        success: false,
        message: `Invalid section '${section}'.`
      });
    }

    const settings = await SiteSetting.findOneAndUpdate(
      { settingKey: "main-settings" },
      {
        $set: {
          [`astralBackgrounds.${section}`]: {
            ...DEFAULT_BACKGROUND_MAPPINGS[section],
            ...sectionConfig
          }
        }
      },
      { new: true, upsert: true, runValidators: true }
    ).lean();

    return res.status(200).json({
      success: true,
      message: `Astral ${section} background saved successfully.`,
      data: settings.astralBackgrounds[section]
    });
  } catch (error) {
    console.error(`Error saving section ${req.params.section}:`, error);
    return res.status(500).json({
      success: false,
      message: "Failed to save section background."
    });
  }
};

/**
 * Upload a reusable background asset to library
 */
exports.uploadBackgroundAsset = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image file provided for upload."
      });
    }

    let imageUrl = "";
    let publicId = "";

    try {
      const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/astral_backgrounds", "image");
      imageUrl = uploadResult.url;
      publicId = uploadResult.publicId;
    } catch (uploadError) {
      console.warn("Cloudinary upload fallback to inline asset:", uploadError.message);
      const mime = req.file.mimetype || "image/png";
      imageUrl = `data:${mime};base64,${req.file.buffer.toString("base64")}`;
      publicId = `local_asset_${Date.now()}`;
    }

    const originalFilename = req.file.originalname || "astral-background.png";
    const cleanName = req.body.name || originalFilename.replace(/\.[^/.]+$/, "").replace(/[^a-zA-Z0-9_-]/g, " ");

    const newAsset = await AstralBackgroundAsset.create({
      name: cleanName,
      originalFilename,
      imageUrl,
      publicId,
      width: 1920,
      height: 1080,
      fileSize: req.file.size || 0,
      format: req.file.mimetype ? req.file.mimetype.split("/")[1] : "png",
      uploadedBy: req.admin ? req.admin._id : null
    });

    return res.status(201).json({
      success: true,
      message: "Background asset uploaded successfully.",
      data: newAsset
    });
  } catch (error) {
    console.error("Error uploading background asset:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to upload background asset."
    });
  }
};

/**
 * List all uploaded background assets
 */
exports.listBackgroundAssets = async (req, res) => {
  try {
    setNoCacheHeaders(res);
    let assets = [];
    if (AstralBackgroundAsset) {
      assets = await AstralBackgroundAsset.find({ isActive: true }).sort({ createdAt: -1 });
    }
    return res.status(200).json({
      success: true,
      data: assets || []
    });
  } catch (error) {
    console.warn("Error listing background assets (safe fallback):", error.message);
    return res.status(200).json({
      success: true,
      data: []
    });
  }
};

/**
 * Delete a background asset
 */
exports.deleteBackgroundAsset = async (req, res) => {
  try {
    const { id } = req.params;
    const asset = await AstralBackgroundAsset.findById(id);

    if (!asset) {
      return res.status(404).json({
        success: false,
        message: "Asset not found."
      });
    }

    await AstralBackgroundAsset.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Background asset deleted successfully."
    });
  } catch (error) {
    console.error("Error deleting background asset:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete background asset."
    });
  }
};

/**
 * Public GET endpoint for Astral background settings
 */
exports.getPublicAstralBackgrounds = async (req, res) => {
  try {
    const settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
    const astralBg = (settings && settings.astralBackgrounds) ? settings.astralBackgrounds : {};

    const merged = {};
    const sections = ["hero", "about", "abilities", "projects", "journey", "achievements", "constellation", "contact"];
    sections.forEach((sec) => {
      const currentSec = astralBg[sec] || {};
      merged[sec] = {
        enabled: currentSec.enabled ?? DEFAULT_BACKGROUND_MAPPINGS[sec].enabled,
        desktopImageUrl: currentSec.desktopImageUrl || DEFAULT_BACKGROUND_MAPPINGS[sec].desktopImageUrl,
        mobileImageUrl: currentSec.mobileImageUrl || "",
        overlayOpacity: currentSec.overlayOpacity ?? DEFAULT_BACKGROUND_MAPPINGS[sec].overlayOpacity,
        overlayColour: currentSec.overlayColour || DEFAULT_BACKGROUND_MAPPINGS[sec].overlayColour,
        brightness: currentSec.brightness ?? DEFAULT_BACKGROUND_MAPPINGS[sec].brightness,
        saturation: currentSec.saturation ?? DEFAULT_BACKGROUND_MAPPINGS[sec].saturation,
        blur: currentSec.blur ?? DEFAULT_BACKGROUND_MAPPINGS[sec].blur,
        parallaxStrength: currentSec.parallaxStrength ?? DEFAULT_BACKGROUND_MAPPINGS[sec].parallaxStrength,
        animationType: currentSec.animationType || DEFAULT_BACKGROUND_MAPPINGS[sec].animationType,
        animationSpeed: currentSec.animationSpeed || DEFAULT_BACKGROUND_MAPPINGS[sec].animationSpeed,
        imageFit: currentSec.imageFit || DEFAULT_BACKGROUND_MAPPINGS[sec].imageFit
      };
    });

    const isCloudEnabled = (settings && settings.astralCloudTransitionEnabled !== undefined)
      ? (settings.astralCloudTransitionEnabled !== false)
      : true;

    const isRegionArrivalEnabled = (settings && settings.astralRegionArrivalEnabled !== undefined)
      ? (settings.astralRegionArrivalEnabled !== false)
      : true;

    merged.cloudTransitionEnabled = isCloudEnabled;
    merged.astralCloudTransitionEnabled = isCloudEnabled;
    merged.regionArrivalEnabled = isRegionArrivalEnabled;
    merged.astralRegionArrivalEnabled = isRegionArrivalEnabled;

    // Attach Hero Portal Settings & Composite Fields
    Object.assign(merged, buildPortalResponse(settings || {}));

    return res.status(200).json({
      success: true,
      data: merged
    });
  } catch (error) {
    console.error("Error fetching public Astral backgrounds:", error);
    return res.status(500).json({
      success: false,
      message: "Server error fetching Astral backgrounds."
    });
  }
};
