const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const SiteSetting = require("../models/SiteSetting");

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

// @desc    Get Public Experience & Animation Settings
// @route   GET /api/public/experience-settings
// @access  Public
const getPublicExperienceSettings = asyncHandler(async (req, res) => {
  const settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
  const experienceSettings = settings?.experienceSettings || defaultExperienceSettings;

  return ApiResponse.success(res, "Public experience settings retrieved successfully.", experienceSettings);
});

module.exports = {
  getPublicExperienceSettings
};
