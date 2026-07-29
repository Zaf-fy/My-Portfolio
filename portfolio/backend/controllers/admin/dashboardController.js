const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Project = require("../../models/Project");
const Skill = require("../../models/Skill");
const Experience = require("../../models/Experience");
const Certificate = require("../../models/Certificate");
const Blog = require("../../models/Blog");
const Contact = require("../../models/Contact");
const Testimonial = require("../../models/Testimonial");
const Analytics = require("../../models/Analytics");

const fallbackCounts = {
  totalProjects: 0,
  publishedProjects: 0,
  draftProjects: 0,
  featuredProjects: 0,
  totalSkills: 0,
  totalExperiences: 0,
  totalCertificates: 0,
  totalBlogs: 0,
  publishedBlogs: 0,
  newContacts: 0,
  approvedTestimonials: 0,
  totalVisitors: 0,
  resumeDownloads: 0
};

// @desc    Get dashboard metrics & telemetry summary
// @route   GET /api/admin/dashboard/summary
// @access  Private
const getDashboardSummary = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Dashboard summary retrieved (connecting mode).", {
      counts: fallbackCounts,
      recentEnquiries: [],
      topProjects: []
    });
  }

  try {
    const [
      totalProjects,
      publishedProjects,
      draftProjects,
      featuredProjects,
      totalSkills,
      totalExperiences,
      totalCertificates,
      totalBlogs,
      publishedBlogs,
      newContacts,
      approvedTestimonials,
      totalVisitors,
      resumeDownloads
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ status: "published" }),
      Project.countDocuments({ status: "draft" }),
      Project.countDocuments({ featured: true }),
      Skill.countDocuments(),
      Experience.countDocuments(),
      Certificate.countDocuments(),
      Blog.countDocuments(),
      Blog.countDocuments({ status: "published" }),
      Contact.countDocuments({ status: "new" }),
      Testimonial.countDocuments({ isApproved: true }),
      Analytics.distinct("sessionId").then((arr) => arr.length).catch(() => 0),
      Analytics.countDocuments({ eventType: "resume_download" }).catch(() => 0)
    ]);

    // Recent 5 enquiries
    const recentEnquiries = await Contact.find().sort({ createdAt: -1 }).limit(5).lean();

    // Top 5 viewed projects
    const topProjects = await Project.find({ status: "published" })
      .sort({ viewCount: -1 })
      .limit(5)
      .select("title slug viewCount category coverImage")
      .lean();

    return ApiResponse.success(res, "Dashboard summary retrieved successfully.", {
      counts: {
        totalProjects,
        publishedProjects,
        draftProjects,
        featuredProjects,
        totalSkills,
        totalExperiences,
        totalCertificates,
        totalBlogs,
        publishedBlogs,
        newContacts,
        approvedTestimonials,
        totalVisitors,
        resumeDownloads
      },
      recentEnquiries,
      topProjects
    });
  } catch (err) {
    return ApiResponse.success(res, "Dashboard summary retrieved (fallback mode).", {
      counts: fallbackCounts,
      recentEnquiries: [],
      topProjects: []
    });
  }
});

// @desc    Get dashboard charts data
// @route   GET /api/admin/dashboard/charts
// @access  Private
const getDashboardCharts = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Dashboard charts data retrieved (connecting mode).", {
      trafficData: [],
      deviceData: [],
      pageViewsData: []
    });
  }

  try {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);

    const trafficData = await Analytics.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo },
          eventType: "page_view"
        }
      },
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    const deviceData = await Analytics.aggregate([
      {
        $group: {
          _id: "$deviceType",
          count: { $sum: 1 }
        }
      }
    ]);

    const pageViewsData = await Analytics.aggregate([
      {
        $match: { eventType: "page_view" }
      },
      {
        $group: {
          _id: "$pagePath",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 6 }
    ]);

    return ApiResponse.success(res, "Dashboard charts data retrieved successfully.", {
      trafficData: trafficData.map((t) => ({
        name: `${t._id.month}/${t._id.year}`,
        visits: t.count
      })),
      deviceData: deviceData.map((d) => ({
        name: d._id || "desktop",
        value: d.count
      })),
      pageViewsData: pageViewsData.map((p) => ({
        name: p._id,
        views: p.count
      }))
    });
  } catch (err) {
    return ApiResponse.success(res, "Dashboard charts data retrieved (fallback mode).", {
      trafficData: [],
      deviceData: [],
      pageViewsData: []
    });
  }
});

module.exports = {
  getDashboardSummary,
  getDashboardCharts
};
