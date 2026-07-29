const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const ResumeDownload = require("../../models/ResumeDownload");
const { exportToCsv } = require("../../services/exportService");

// @desc    Get Resume Download Analytics & Metrics (Admin)
// @route   GET /api/admin/analytics/resume
// @access  Private
const getResumeAnalytics = asyncHandler(async (req, res) => {
  const [totalDownloads, downloadsToday, downloadsThisMonth, downloads] = await Promise.all([
    ResumeDownload.countDocuments(),
    ResumeDownload.countDocuments({
      createdAt: { $gte: new Date(new Date().setHours(0, 0, 0, 0)) }
    }),
    ResumeDownload.countDocuments({
      createdAt: { $gte: new Date(new Date().setDate(1)) }
    }),
    ResumeDownload.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean()
  ]);

  return ApiResponse.success(res, "Resume analytics retrieved successfully.", {
    summary: {
      totalDownloads,
      downloadsToday,
      downloadsThisMonth
    },
    recentDownloads: downloads
  });
});

// @desc    Export Resume Download Records to CSV (Admin)
// @route   GET /api/admin/analytics/resume/export
// @access  Private
const exportResumeAnalytics = asyncHandler(async (req, res) => {
  const downloads = await ResumeDownload.find().sort({ createdAt: -1 }).lean();

  const formatted = downloads.map((d) => ({
    "Download ID": d._id.toString(),
    Version: d.resumeVersion,
    File: d.fileName,
    Page: d.pagePath,
    Referrer: d.referrer,
    Device: d.deviceType,
    Browser: d.browser,
    OS: d.operatingSystem,
    Status: d.status,
    Date: new Date(d.createdAt).toISOString()
  }));

  const csv = exportToCsv(formatted);
  res.header("Content-Type", "text/csv");
  res.attachment("resume_downloads_report.csv");
  return res.send(csv);
});

module.exports = {
  getResumeAnalytics,
  exportResumeAnalytics
};
