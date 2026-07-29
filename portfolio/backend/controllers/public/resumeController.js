const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Profile = require("../../models/Profile");
const ResumeDownload = require("../../models/ResumeDownload");
const Analytics = require("../../models/Analytics");
const crypto = require("crypto");
const uaparser = require("ua-parser-js");

const hashIp = (ip) => {
  if (!ip) return "";
  const secret = process.env.ANALYTICS_HASH_SECRET || "default_ip_hash_secret_2026";
  return crypto.createHmac("sha256", secret).update(ip).digest("hex");
};

// @desc    Get Active Resume Metadata
// @route   GET /api/resume
// @access  Public
const getResumeInfo = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ isPublished: true }).lean();
  const resume = profile?.resume;

  if (!resume || !resume.url) {
    return ApiResponse.success(res, "Resume metadata retrieved.", { available: false });
  }

  return ApiResponse.success(res, "Resume metadata retrieved successfully.", {
    available: true,
    fileName: resume.fileName || "resume.pdf",
    version: resume.version || "1.0",
    uploadedAt: resume.uploadedAt
  });
});

// @desc    Secure Resume Download Tracker
// @route   GET /api/resume/download
// @access  Public
const downloadResume = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ isPublished: true }).lean();
  const resume = profile?.resume;

  if (!resume || !resume.url) {
    return ApiResponse.error(res, "Resume document is currently unavailable.", [], 404);
  }

  const userAgentString = req.headers["user-agent"] || "";
  const parser = new uaparser(userAgentString);
  const uaResult = parser.getResult();
  const rawIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "";
  const ipHash = hashIp(rawIp.split(",")[0].trim());

  // Record Resume Download Log
  await ResumeDownload.create({
    sessionId: req.headers["x-session-id"] || "",
    resumeVersion: resume.version || "1.0",
    fileName: resume.fileName || "resume.pdf",
    pagePath: req.query.path || "/",
    referrer: req.headers["referer"] || "direct",
    deviceType: uaResult.device.type || "desktop",
    browser: `${uaResult.browser.name || "Unknown"} ${uaResult.browser.version || ""}`.trim(),
    operatingSystem: `${uaResult.os.name || "Unknown"} ${uaResult.os.version || ""}`.trim(),
    ipHash,
    status: "completed"
  });

  // Record Analytics Event
  await Analytics.create({
    sessionId: req.headers["x-session-id"] || "",
    eventType: "resume_download",
    pagePath: req.query.path || "/",
    resumeVersion: resume.version || "1.0",
    referrer: req.headers["referer"] || "direct",
    deviceType: uaResult.device.type || "desktop",
    browser: uaResult.browser.name || "",
    operatingSystem: uaResult.os.name || "",
    ipHash
  });

  // Redirect to secure Cloudinary file URL
  return res.redirect(resume.url);
});

module.exports = {
  getResumeInfo,
  downloadResume
};
