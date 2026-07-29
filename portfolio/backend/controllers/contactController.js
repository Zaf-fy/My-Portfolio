const crypto = require("crypto");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const Contact = require("../models/Contact");
const Analytics = require("../models/Analytics");
const { sendContactEmailNotification } = require("../services/emailService");

// Helper to sanitize object values from basic mongo operators
const sanitizeInput = (val) => {
  if (typeof val === "string") {
    return val.replace(/\$/g, "");
  }
  return val;
};

// @desc    Submit a contact message
// @route   POST /api/contacts
// @access  Public
const submitContact = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    phone,
    subject,
    projectType,
    budgetRange,
    message
  } = req.body;

  const rawIp = req.ip || req.headers["x-forwarded-for"] || "";
  const hashSecret = process.env.ANALYTICS_HASH_SECRET || "default_secret";
  const ipHash = rawIp ? crypto.createHmac("sha256", hashSecret).update(rawIp).digest("hex") : "";
  const userAgent = req.headers["user-agent"] || "";

  const contactData = {
    name: sanitizeInput(name),
    email: sanitizeInput(email).toLowerCase(),
    phone: sanitizeInput(phone || ""),
    subject: sanitizeInput(subject),
    projectType: sanitizeInput(projectType || "Other"),
    budgetRange: sanitizeInput(budgetRange || ""),
    message: sanitizeInput(message),
    status: "new",
    ipHash,
    userAgent
  };

  // Save enquiry in MongoDB Atlas
  const contact = await Contact.create(contactData);

  // Track contact_submit analytics
  try {
    await Analytics.create({
      sessionId: req.headers["x-session-id"] || "anonymous",
      eventType: "contact_submit",
      pagePath: "/contact",
      referrer: req.headers.referer || "",
      deviceType: /mobile/i.test(userAgent) ? "mobile" : "desktop",
      browser: userAgent,
      ipHash
    });
  } catch (err) {
    console.error("Analytics log error on contact submit:", err.message);
  }

  // Trigger non-blocking email notification
  sendContactEmailNotification(contactData).catch((err) => {
    console.error("Async email dispatch error:", err);
  });

  return ApiResponse.success(res, "Your message was sent successfully.", {
    contactId: contact._id
  }, 201);
});

module.exports = {
  submitContact
};
