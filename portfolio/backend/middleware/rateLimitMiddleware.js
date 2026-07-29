const rateLimit = require("express-rate-limit");
const ApiResponse = require("../utils/apiResponse");

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 300, // Limit each IP to 300 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return ApiResponse.error(res, "Too many requests from this IP, please try again later.", [], 429);
  }
});

const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit contact submissions to 5 per hour per IP
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return ApiResponse.error(
      res,
      "You have exceeded the maximum message submissions allowed per hour. Please try again later.",
      [],
      429
    );
  }
});

const analyticsLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 60, // Limit analytics events to 60 per minute per IP
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    return ApiResponse.error(res, "Too many analytics events submitted.", [], 429);
  }
});

module.exports = {
  globalLimiter,
  contactLimiter,
  analyticsLimiter
};
