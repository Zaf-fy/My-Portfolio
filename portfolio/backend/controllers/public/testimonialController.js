const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Testimonial = require("../../models/Testimonial");
const EmailNotification = require("../../models/EmailNotification");
const sanitizeHtml = require("sanitize-html");

// @desc    Submit Public Testimonial
// @route   POST /api/testimonials/submit
// @access  Public
const submitPublicTestimonial = asyncHandler(async (req, res) => {
  const { name, email, designation, company, relationship, message, rating, consentToPublish } = req.body;

  if (!name || !email || !message) {
    return ApiResponse.error(res, "Name, email, and testimonial message are required.", [], 400);
  }

  if (!consentToPublish) {
    return ApiResponse.error(res, "Consent to publish is required to submit a testimonial.", [], 400);
  }

  const sanitizedMessage = sanitizeHtml(message, { allowedTags: [], allowedAttributes: {} });

  const testimonial = await Testimonial.create({
    name,
    email,
    designation: designation || "",
    company: company || "",
    relationship: relationship || "other",
    message: sanitizedMessage,
    rating: Number(rating) || 5,
    source: "public_submission",
    submissionStatus: "pending",
    consentToPublish: Boolean(consentToPublish)
  });

  // Queue admin email notification
  await EmailNotification.create({
    type: "testimonial_admin_alert",
    recipient: process.env.ADMIN_NOTIFICATION_EMAIL || process.env.ADMIN_EMAIL || "admin@portfolio.dev",
    subject: `New Testimonial Submitted by ${name}`,
    relatedEntityType: "testimonial",
    relatedEntityId: testimonial._id
  });

  return ApiResponse.success(res, "Thank you. Your testimonial was submitted for review.", { id: testimonial._id });
});

// @desc    Get Approved Public Testimonials
// @route   GET /api/testimonials
// @access  Public
const getApprovedTestimonials = asyncHandler(async (req, res) => {
  const testimonials = await Testimonial.find({
    submissionStatus: "approved",
    consentToPublish: true
  })
    .sort({ displayOrder: 1, createdAt: -1 })
    .select("-email -rejectionReason")
    .lean();

  return ApiResponse.success(res, "Approved testimonials retrieved successfully.", testimonials);
});

module.exports = {
  submitPublicTestimonial,
  getApprovedTestimonials
};
