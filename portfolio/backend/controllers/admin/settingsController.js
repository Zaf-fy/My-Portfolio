const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const SiteSetting = require("../../models/SiteSetting");
const { uploadFileToCloudinary, deleteFileFromCloudinary } = require("../../services/cloudinaryService");
const { logActivity } = require("../../services/activityLogService");

const fallbackSettings = {
  settingKey: "main-settings",
  siteTitle: "Mushraf Mohamed | Dynamic Full-Stack Developer Portfolio"
};

const getAdminSettings = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Site settings retrieved (connecting mode).", fallbackSettings);
  }

  try {
    let settings = await SiteSetting.findOne({ settingKey: "main-settings" });
    if (!settings) {
      settings = await SiteSetting.create(fallbackSettings);
    }
    return ApiResponse.success(res, "Site settings retrieved successfully.", settings);
  } catch (err) {
    return ApiResponse.success(res, "Site settings retrieved (fallback mode).", fallbackSettings);
  }
});

const updateAdminSettings = asyncHandler(async (req, res) => {
  const existingSettings = await SiteSetting.findOne({ settingKey: "main-settings" });

  const updateData = { ...req.body };

  // Parse nested JSON fields
  if (typeof updateData.seo === "string") {
    try { updateData.seo = JSON.parse(updateData.seo); } catch (e) {}
  }
  if (typeof updateData.socialLinks === "string") {
    try { updateData.socialLinks = JSON.parse(updateData.socialLinks); } catch (e) {}
  }
  if (typeof updateData.logo === "string") {
    try { updateData.logo = JSON.parse(updateData.logo); } catch (e) {}
  }
  if (typeof updateData.favicon === "string") {
    try { updateData.favicon = JSON.parse(updateData.favicon); } catch (e) {}
  }

  // Handle Logo Upload
  if (req.files && req.files.logo && req.files.logo[0]) {
    const uploadResult = await uploadFileToCloudinary(req.files.logo[0].buffer, "portfolio/settings", "image");
    if (existingSettings?.logo?.publicId) {
      await deleteFileFromCloudinary(existingSettings.logo.publicId, "image");
    }
    updateData.logo = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: updateData.siteTitle || "Logo"
    };
  }

  // Handle Favicon Upload
  if (req.files && req.files.favicon && req.files.favicon[0]) {
    const uploadResult = await uploadFileToCloudinary(req.files.favicon[0].buffer, "portfolio/settings", "image");
    if (existingSettings?.favicon?.publicId) {
      await deleteFileFromCloudinary(existingSettings.favicon.publicId, "image");
    }
    updateData.favicon = {
      url: uploadResult.url,
      publicId: uploadResult.publicId
    };
  }

  const updatedSettings = await SiteSetting.findOneAndUpdate(
    { settingKey: "main-settings" },
    updateData,
    { new: true, upsert: true, runValidators: true }
  );

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_SETTINGS",
    module: "settings",
    description: "Updated global website settings.",
    changes: updateData,
    req
  });

  return ApiResponse.success(res, "Website settings updated successfully.", updatedSettings);
});

module.exports = {
  getAdminSettings,
  updateAdminSettings
};
