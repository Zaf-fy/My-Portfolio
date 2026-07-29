const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const SiteSetting = require("../../models/SiteSetting");
const { logActivity } = require("../../services/activityLogService");

const getAdminHomepageTemplate = asyncHandler(async (req, res) => {
  let settings = await SiteSetting.findOne({ settingKey: "main-settings" });
  if (!settings) {
    settings = await SiteSetting.create({ settingKey: "main-settings" });
  }

  const tmplSettings = settings.homePageTemplateSettings || {};
  const activeTemplate = tmplSettings.activeTemplate || "classic";
  const draftTemplate = tmplSettings.draftTemplate || activeTemplate;
  const previousTemplate = tmplSettings.previousTemplate || "classic";
  const terminalEnabled = tmplSettings.terminalEnabled !== false;
  const astralEnabled = tmplSettings.astralEnabled !== false;

  const availableTemplates = [
    {
      id: "classic",
      name: "Classic Portfolio",
      description: "Current clean and professional homepage layout",
      status: activeTemplate === "classic" ? "active" : "available"
    },
    {
      id: "terminal",
      name: "Terminal Portfolio",
      description: "Futuristic developer terminal experience",
      status: activeTemplate === "terminal" ? "active" : (terminalEnabled ? "available" : "disabled")
    },
    {
      id: "astral",
      name: "Astral Realm",
      description: "Anime fantasy RPG developer portfolio",
      status: activeTemplate === "astral" ? "active" : (astralEnabled ? "available" : "disabled")
    }
  ];

  return ApiResponse.success(res, "Homepage template settings retrieved successfully.", {
    activeTemplate,
    draftTemplate,
    previousTemplate,
    terminalEnabled,
    astralEnabled,
    publishedAt: tmplSettings.publishedAt || null,
    publishedBy: tmplSettings.publishedBy || null,
    lastChangedAt: tmplSettings.lastChangedAt || null,
    availableTemplates
  });
});

const updateHomepageTemplateDraft = asyncHandler(async (req, res) => {
  const { template } = req.body;
  if (!["classic", "terminal", "astral"].includes(template)) {
    return ApiResponse.badRequest(res, "Invalid template selection. Allowed values: classic, terminal, astral.");
  }

  const updatedSettings = await SiteSetting.findOneAndUpdate(
    { settingKey: "main-settings" },
    {
      $set: {
        "homePageTemplateSettings.draftTemplate": template,
        "homePageTemplateSettings.lastChangedAt": new Date(),
        "homePageTemplateSettings.lastChangedBy": req.admin?._id || null
      }
    },
    { new: true, upsert: true }
  );

  await logActivity({
    admin: req.admin?._id,
    adminName: req.admin?.name || "Admin",
    action: "UPDATE_HOMEPAGE_TEMPLATE_DRAFT",
    module: "settings",
    description: `Saved homepage template draft as "${template}".`,
    req
  });

  return ApiResponse.success(res, `Draft template saved as "${template}".`, {
    draftTemplate: updatedSettings.homePageTemplateSettings.draftTemplate
  });
});

const publishHomepageTemplate = asyncHandler(async (req, res) => {
  const { template } = req.body;
  if (!["classic", "terminal", "astral"].includes(template)) {
    return ApiResponse.badRequest(res, "Invalid template selection. Allowed values: classic, terminal, astral.");
  }

  const settings = await SiteSetting.findOne({ settingKey: "main-settings" });
  const currentActive = settings?.homePageTemplateSettings?.activeTemplate || "classic";
  const terminalEnabled = settings?.homePageTemplateSettings?.terminalEnabled !== false;
  const astralEnabled = settings?.homePageTemplateSettings?.astralEnabled !== false;

  if (template === "terminal" && !terminalEnabled) {
    return ApiResponse.badRequest(res, "Terminal template is currently disabled in site settings.");
  }
  if (template === "astral" && !astralEnabled) {
    return ApiResponse.badRequest(res, "Astral Realm template is currently disabled in site settings.");
  }

  const updatedSettings = await SiteSetting.findOneAndUpdate(
    { settingKey: "main-settings" },
    {
      $set: {
        "homePageTemplateSettings.previousTemplate": currentActive,
        "homePageTemplateSettings.activeTemplate": template,
        "homePageTemplateSettings.draftTemplate": template,
        "homePageTemplateSettings.publishedAt": new Date(),
        "homePageTemplateSettings.publishedBy": req.admin?._id || null,
        "homePageTemplateSettings.lastChangedAt": new Date(),
        "homePageTemplateSettings.lastChangedBy": req.admin?._id || null
      }
    },
    { new: true, upsert: true }
  );

  await logActivity({
    admin: req.admin?._id,
    adminName: req.admin?.name || "Admin",
    action: "homepage_template_published",
    module: "settings",
    description: `Published public homepage template as "${template}" (previous: "${currentActive}").`,
    req
  });

  return ApiResponse.success(res, `Homepage template "${template}" published successfully!`, {
    activeTemplate: updatedSettings.homePageTemplateSettings.activeTemplate,
    previousTemplate: updatedSettings.homePageTemplateSettings.previousTemplate,
    publishedAt: updatedSettings.homePageTemplateSettings.publishedAt
  });
});

const restoreHomepageTemplate = asyncHandler(async (req, res) => {
  const settings = await SiteSetting.findOne({ settingKey: "main-settings" });
  const currentActive = settings?.homePageTemplateSettings?.activeTemplate || "classic";
  const previousTemplate = settings?.homePageTemplateSettings?.previousTemplate || "classic";

  if (currentActive === previousTemplate) {
    return ApiResponse.badRequest(res, "Previous template is identical to current active template.");
  }

  const updatedSettings = await SiteSetting.findOneAndUpdate(
    { settingKey: "main-settings" },
    {
      $set: {
        "homePageTemplateSettings.previousTemplate": currentActive,
        "homePageTemplateSettings.activeTemplate": previousTemplate,
        "homePageTemplateSettings.draftTemplate": previousTemplate,
        "homePageTemplateSettings.publishedAt": new Date(),
        "homePageTemplateSettings.publishedBy": req.admin?._id || null,
        "homePageTemplateSettings.lastChangedAt": new Date(),
        "homePageTemplateSettings.lastChangedBy": req.admin?._id || null
      }
    },
    { new: true, upsert: true }
  );

  await logActivity({
    admin: req.admin?._id,
    adminName: req.admin?.name || "Admin",
    action: "homepage_template_restored",
    module: "settings",
    description: `Restored homepage template to "${previousTemplate}".`,
    req
  });

  return ApiResponse.success(res, `Restored homepage template to "${previousTemplate}".`, {
    activeTemplate: updatedSettings.homePageTemplateSettings.activeTemplate,
    previousTemplate: updatedSettings.homePageTemplateSettings.previousTemplate
  });
});

const createPreviewToken = asyncHandler(async (req, res) => {
  const secret = process.env.PREVIEW_TOKEN_SECRET || "portfolio_preview_token_secret_key_9988776655_2026";
  const expiresIn = process.env.PREVIEW_TOKEN_EXPIRES_IN || "10m";

  const token = jwt.sign(
    {
      adminId: req.admin?._id,
      adminName: req.admin?.name,
      role: req.admin?.role,
      type: "homepage_preview"
    },
    secret,
    { expiresIn }
  );

  return ApiResponse.success(res, "Preview token generated successfully.", {
    previewToken: token,
    expiresIn
  });
});

module.exports = {
  getAdminHomepageTemplate,
  updateHomepageTemplateDraft,
  publishHomepageTemplate,
  restoreHomepageTemplate,
  createPreviewToken
};
