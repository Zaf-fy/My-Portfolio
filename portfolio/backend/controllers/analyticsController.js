const crypto = require("crypto");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const Analytics = require("../models/Analytics");

const ALLOWED_EVENT_TYPES = [
  "page_view",
  "project_view",
  "resume_download",
  "contact_submit",
  "external_link_click"
];

// @desc    Track visitor event
// @route   POST /api/analytics/event
// @access  Public
const trackEvent = asyncHandler(async (req, res) => {
  const {
    sessionId,
    eventType,
    pagePath,
    projectId,
    referrer,
    deviceType,
    browser,
    operatingSystem,
    country,
    metadata
  } = req.body;

  if (!eventType || !ALLOWED_EVENT_TYPES.includes(eventType)) {
    return ApiResponse.error(res, "Invalid or unauthorized event type", [], 400);
  }

  const rawIp = req.ip || req.headers["x-forwarded-for"] || "";
  const hashSecret = process.env.ANALYTICS_HASH_SECRET || "default_secret";
  const ipHash = rawIp ? crypto.createHmac("sha256", hashSecret).update(rawIp).digest("hex") : "";

  const analyticsEntry = await Analytics.create({
    sessionId: sessionId || "anonymous",
    eventType,
    pagePath: pagePath || "/",
    projectId: projectId || null,
    referrer: referrer || req.headers.referer || "",
    deviceType: deviceType || (/mobile/i.test(req.headers["user-agent"] || "") ? "mobile" : "desktop"),
    browser: browser || "",
    operatingSystem: operatingSystem || "",
    country: country || "",
    ipHash,
    metadata: metadata || {}
  });

  return ApiResponse.success(res, "Analytics event tracked successfully", {
    id: analyticsEntry._id
  }, 201);
});

module.exports = {
  trackEvent
};
