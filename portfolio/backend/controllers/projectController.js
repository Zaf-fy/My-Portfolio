const crypto = require("crypto");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const Project = require("../models/Project");
const Analytics = require("../models/Analytics");

// @desc    Get published projects with optional filters
// @route   GET /api/projects
// @access  Public
const getProjects = asyncHandler(async (req, res) => {
  const { category, technology, developmentStatus, featured } = req.query;

  const query = { status: "published" };

  if (category) {
    query.category = category;
  }

  if (developmentStatus) {
    query.developmentStatus = developmentStatus;
  }

  if (featured === "true") {
    query.featured = true;
  }

  if (technology) {
    query["technologies.name"] = { $regex: new RegExp(technology, "i") };
  }

  const projects = await Project.find(query)
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  return ApiResponse.success(res, "Projects retrieved successfully", projects);
});

// @desc    Get featured published projects
// @route   GET /api/projects/featured
// @access  Public
const getFeaturedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ status: "published", featured: true })
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();

  return ApiResponse.success(res, "Featured projects retrieved successfully", projects);
});

// @desc    Get single project details by slug
// @route   GET /api/projects/:slug
// @access  Public
const getProjectBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;

  const project = await Project.findOne({ slug: slug.toLowerCase(), status: "published" });

  if (!project) {
    return ApiResponse.error(res, "Project not found", [], 404);
  }

  // Increment view count safely
  project.viewCount = (project.viewCount || 0) + 1;
  await project.save();

  // Record analytics event
  try {
    const rawIp = req.ip || req.headers["x-forwarded-for"] || "";
    const hashSecret = process.env.ANALYTICS_HASH_SECRET || "default_secret";
    const ipHash = rawIp ? crypto.createHmac("sha256", hashSecret).update(rawIp).digest("hex") : "";

    await Analytics.create({
      sessionId: req.headers["x-session-id"] || "anonymous",
      eventType: "project_view",
      pagePath: `/projects/${slug}`,
      projectId: project._id,
      referrer: req.headers.referer || "",
      deviceType: req.headers["user-agent"] && /mobile/i.test(req.headers["user-agent"]) ? "mobile" : "desktop",
      browser: req.headers["user-agent"] || "",
      ipHash
    });
  } catch (analyticsErr) {
    console.error("Analytics tracking error:", analyticsErr.message);
  }

  // Fetch related projects (same category or shared tech)
  const relatedProjects = await Project.find({
    _id: { $ne: project._id },
    status: "published",
    category: project.category
  })
    .sort({ displayOrder: 1 })
    .limit(3)
    .lean();

  return ApiResponse.success(res, "Project details retrieved successfully", {
    project: project.toObject(),
    relatedProjects
  });
});

module.exports = {
  getProjects,
  getFeaturedProjects,
  getProjectBySlug
};
