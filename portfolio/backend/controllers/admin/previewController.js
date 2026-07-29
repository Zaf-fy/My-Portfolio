const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Project = require("../../models/Project");
const Blog = require("../../models/Blog");
const { generatePreviewToken, verifyPreviewToken } = require("../../services/previewTokenService");
const { logActivity } = require("../../services/activityLogService");

// @desc    Generate Signed Draft Preview Token (Admin)
// @route   POST /api/admin/preview/token
// @access  Private
const createDraftPreviewToken = asyncHandler(async (req, res) => {
  const { type, identifier } = req.body; // type: "project" | "blog" | "site"

  if (!type || !identifier) {
    return ApiResponse.error(res, "Preview type and target identifier are required.", [], 400);
  }

  const token = generatePreviewToken({
    type,
    identifier,
    adminId: req.admin._id
  });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "GENERATE_PREVIEW_TOKEN",
    module: "preview",
    description: `Generated short-lived draft preview token for ${type} '${identifier}'.`,
    req
  });

  return ApiResponse.success(res, "Draft preview token generated.", {
    token,
    previewUrl: `/preview/${type}/${identifier}?token=${token}`
  });
});

// @desc    Get Signed Draft Preview Object
// @route   GET /api/preview/:type/:identifier
// @access  Signed Token Required
const getDraftPreviewContent = asyncHandler(async (req, res) => {
  const { type, identifier } = req.params;
  const token = req.query.token;

  if (!token) {
    return ApiResponse.error(res, "Preview token required.", [], 401);
  }

  let decoded;
  try {
    decoded = verifyPreviewToken(token);
  } catch (err) {
    return ApiResponse.error(res, "Preview link expired or invalid. Generate a new preview link from the admin panel.", [], 401);
  }

  if (decoded.type !== type || decoded.identifier !== identifier) {
    return ApiResponse.error(res, "Preview token scope mismatch.", [], 403);
  }

  let content = null;

  if (type === "project") {
    content = await Project.findOne({
      $or: [{ slug: identifier }, { _id: mongoose.Types.ObjectId.isValid(identifier) ? identifier : null }]
    }).lean();
  } else if (type === "blog") {
    content = await Blog.findOne({
      $or: [{ slug: identifier }, { _id: mongoose.Types.ObjectId.isValid(identifier) ? identifier : null }]
    }).lean();
  }

  if (!content) {
    return ApiResponse.error(res, "Draft preview target content not found.", [], 404);
  }

  return ApiResponse.success(res, "Draft content retrieved successfully.", content);
});

module.exports = {
  createDraftPreviewToken,
  getDraftPreviewContent
};
