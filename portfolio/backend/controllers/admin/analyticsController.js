const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Analytics = require("../../models/Analytics");

const getRangeDate = (range) => {
  const now = new Date();
  if (range === "7d") now.setDate(now.getDate() - 7);
  else if (range === "90d") now.setDate(now.getDate() - 90);
  else now.setDate(now.getDate() - 30); // default 30d
  return now;
};

// @desc    Get Analytics Telemetry Summary
// @route   GET /api/admin/analytics/summary
// @access  Private
const getAnalyticsSummary = asyncHandler(async (req, res) => {
  const { range = "30d" } = req.query;
  const startDate = getRangeDate(range);

  const [totalPageViews, totalUniqueVisitors, totalResumeDownloads, totalContactSubmissions] = await Promise.all([
    Analytics.countDocuments({ createdAt: { $gte: startDate }, eventType: "page_view" }),
    Analytics.distinct("sessionId", { createdAt: { $gte: startDate } }).then((arr) => arr.length),
    Analytics.countDocuments({ createdAt: { $gte: startDate }, eventType: "resume_download" }),
    Analytics.countDocuments({ createdAt: { $gte: startDate }, eventType: "contact_submit" })
  ]);

  return ApiResponse.success(res, "Analytics summary retrieved successfully.", {
    range,
    totalPageViews,
    totalUniqueVisitors,
    totalResumeDownloads,
    totalContactSubmissions
  });
});

// @desc    Get Traffic Over Time
// @route   GET /api/admin/analytics/traffic
// @access  Private
const getAnalyticsTraffic = asyncHandler(async (req, res) => {
  const { range = "30d" } = req.query;
  const startDate = getRangeDate(range);

  const traffic = await Analytics.aggregate([
    {
      $match: {
        createdAt: { $gte: startDate },
        eventType: "page_view"
      }
    },
    {
      $group: {
        _id: {
          year: { $year: "$createdAt" },
          month: { $month: "$createdAt" },
          day: { $dayOfMonth: "$createdAt" }
        },
        views: { $sum: 1 },
        visitors: { $addToSet: "$sessionId" }
      }
    },
    {
      $project: {
        date: {
          $concat: [
            { $toString: "$_id.year" },
            "-",
            { $toString: "$_id.month" },
            "-",
            { $toString: "$_id.day" }
          ]
        },
        views: 1,
        visitors: { $size: "$visitors" }
      }
    },
    { $sort: { date: 1 } }
  ]);

  return ApiResponse.success(res, "Analytics traffic retrieved successfully.", traffic);
});

// @desc    Get Top Viewed Projects
// @route   GET /api/admin/analytics/projects
// @access  Private
const getAnalyticsProjects = asyncHandler(async (req, res) => {
  const projectViews = await Analytics.aggregate([
    {
      $match: { eventType: "project_view", projectId: { $ne: null } }
    },
    {
      $group: {
        _id: "$projectId",
        views: { $sum: 1 }
      }
    },
    { $sort: { views: -1 } },
    { $limit: 10 },
    {
      $lookup: {
        from: "projects",
        localField: "_id",
        foreignField: "_id",
        as: "projectInfo"
      }
    },
    {
      $unwind: { path: "$projectInfo", preserveNullAndEmptyArrays: true }
    },
    {
      $project: {
        projectId: "$_id",
        title: "$projectInfo.title",
        slug: "$projectInfo.slug",
        category: "$projectInfo.category",
        views: 1
      }
    }
  ]);

  return ApiResponse.success(res, "Project analytics retrieved successfully.", projectViews);
});

// @desc    Get Device Breakdown
// @route   GET /api/admin/analytics/devices
// @access  Private
const getAnalyticsDevices = asyncHandler(async (req, res) => {
  const devices = await Analytics.aggregate([
    {
      $group: {
        _id: "$deviceType",
        count: { $sum: 1 }
      }
    }
  ]);

  return ApiResponse.success(res, "Device breakdown retrieved successfully.", devices);
});

module.exports = {
  getAnalyticsSummary,
  getAnalyticsTraffic,
  getAnalyticsProjects,
  getAnalyticsDevices
};
