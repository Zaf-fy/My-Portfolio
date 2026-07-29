const express = require("express");
const router = express.Router();
const { trackEvent } = require("../controllers/analyticsController");
const { analyticsLimiter } = require("../middleware/rateLimitMiddleware");

router.post("/event", analyticsLimiter, trackEvent);

module.exports = router;
