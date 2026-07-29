const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const SiteSetting = require("../../models/SiteSetting");
const { logActivity } = require("../../services/activityLogService");

const defaultExperienceSettings = {
  animationIntensity: "medium",
  enableSmoothScroll: true,
  enablePageTransitions: true,
  enableThreeHero: true,
  enableParticles: true,
  enableCustomCursor: true,
  enableCursorSpotlight: true,
  enableMagneticButtons: true,
  enableCardTilt: true,
  enableImageParallax: true,
  enableAnimatedStatistics: true,
  enableScrollProgress: true,
  threeHeroStyle: "developer_workspace",
  particleDensity: "medium",
  cursorStyle: "combined"
};

// @desc    Get Experience Settings (Admin)
// @route   GET /api/admin/settings/experience
// @access  Private
const getExperienceSettings = asyncHandler(async (req, res) => {
  let settings = await SiteSetting.findOne({ settingKey: "main-settings" });
  if (!settings) {
    settings = await SiteSetting.create({
      settingKey: "main-settings",
      experienceSettings: defaultExperienceSettings
    });
  }
  return ApiResponse.success(res, "Experience settings retrieved successfully.", settings.experienceSettings || defaultExperienceSettings);
});

// @desc    Update Experience Settings (Admin)
// @route   PATCH /api/admin/settings/experience
// @access  Private
const updateExperienceSettings = asyncHandler(async (req, res) => {
  const {
    animationIntensity,
    enableSmoothScroll,
    enablePageTransitions,
    enableThreeHero,
    enableParticles,
    enableCustomCursor,
    enableCursorSpotlight,
    enableMagneticButtons,
    enableCardTilt,
    enableImageParallax,
    enableAnimatedStatistics,
    enableScrollProgress,
    threeHeroStyle,
    particleDensity,
    cursorStyle
  } = req.body;

  // Input validations
  if (animationIntensity && !["off", "low", "medium", "high"].includes(animationIntensity)) {
    return ApiResponse.error(res, "Invalid animation intensity value.", [], 400);
  }
  if (threeHeroStyle && !["developer_workspace", "technology_orbit", "abstract_network", "minimal_geometry"].includes(threeHeroStyle)) {
    return ApiResponse.error(res, "Invalid Three.js hero style value.", [], 400);
  }
  if (particleDensity && !["low", "medium", "high"].includes(particleDensity)) {
    return ApiResponse.error(res, "Invalid particle density value.", [], 400);
  }
  if (cursorStyle && !["dot", "ring", "spotlight", "combined"].includes(cursorStyle)) {
    return ApiResponse.error(res, "Invalid cursor style value.", [], 400);
  }

  let settings = await SiteSetting.findOne({ settingKey: "main-settings" });
  const currentExperience = settings?.experienceSettings?.toObject() || defaultExperienceSettings;

  const updatedExperience = {
    ...currentExperience,
    ...(animationIntensity && { animationIntensity }),
    ...(enableSmoothScroll !== undefined && { enableSmoothScroll: Boolean(enableSmoothScroll) }),
    ...(enablePageTransitions !== undefined && { enablePageTransitions: Boolean(enablePageTransitions) }),
    ...(enableThreeHero !== undefined && { enableThreeHero: Boolean(enableThreeHero) }),
    ...(enableParticles !== undefined && { enableParticles: Boolean(enableParticles) }),
    ...(enableCustomCursor !== undefined && { enableCustomCursor: Boolean(enableCustomCursor) }),
    ...(enableCursorSpotlight !== undefined && { enableCursorSpotlight: Boolean(enableCursorSpotlight) }),
    ...(enableMagneticButtons !== undefined && { enableMagneticButtons: Boolean(enableMagneticButtons) }),
    ...(enableCardTilt !== undefined && { enableCardTilt: Boolean(enableCardTilt) }),
    ...(enableImageParallax !== undefined && { enableImageParallax: Boolean(enableImageParallax) }),
    ...(enableAnimatedStatistics !== undefined && { enableAnimatedStatistics: Boolean(enableAnimatedStatistics) }),
    ...(enableScrollProgress !== undefined && { enableScrollProgress: Boolean(enableScrollProgress) }),
    ...(threeHeroStyle && { threeHeroStyle }),
    ...(particleDensity && { particleDensity }),
    ...(cursorStyle && { cursorStyle })
  };

  const updatedSettings = await SiteSetting.findOneAndUpdate(
    { settingKey: "main-settings" },
    { experienceSettings: updatedExperience },
    { new: true, upsert: true, runValidators: true }
  );

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_EXPERIENCE_SETTINGS",
    module: "settings",
    description: `Updated public animation intensity to '${updatedExperience.animationIntensity}' and Three.js style to '${updatedExperience.threeHeroStyle}'.`,
    changes: updatedExperience,
    req
  });

  return ApiResponse.success(res, "Experience settings updated successfully.", updatedSettings.experienceSettings);
});

// @desc    Reset Experience Settings to Recommended Defaults
// @route   POST /api/admin/settings/experience/reset
// @access  Private
const resetExperienceSettings = asyncHandler(async (req, res) => {
  const updatedSettings = await SiteSetting.findOneAndUpdate(
    { settingKey: "main-settings" },
    { experienceSettings: defaultExperienceSettings },
    { new: true, upsert: true }
  );

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "RESET_EXPERIENCE_SETTINGS",
    module: "settings",
    description: "Reset experience settings to recommended application defaults.",
    req
  });

  return ApiResponse.success(res, "Experience settings reset to defaults.", updatedSettings.experienceSettings);
});

module.exports = {
  getExperienceSettings,
  updateExperienceSettings,
  resetExperienceSettings
};
