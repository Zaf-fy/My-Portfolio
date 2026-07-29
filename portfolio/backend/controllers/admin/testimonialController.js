const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Testimonial = require("../../models/Testimonial");
const { uploadFileToCloudinary, deleteFileFromCloudinary } = require("../../services/cloudinaryService");
const { logActivity } = require("../../services/activityLogService");

const getTestimonials = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Testimonials retrieved (connecting mode).", []);
  }

  try {
    const { isApproved, isFeatured } = req.query;
    const filter = {};
    if (isApproved === "true") filter.isApproved = true;
    if (isApproved === "false") filter.isApproved = false;
    if (isFeatured === "true") filter.isFeatured = true;

    const testimonials = await Testimonial.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return ApiResponse.success(res, "Testimonials retrieved successfully.", testimonials);
  } catch (err) {
    return ApiResponse.success(res, "Testimonials retrieved (fallback mode).", []);
  }
});

const createTestimonial = asyncHandler(async (req, res) => {
  const { name, designation, company, message, rating, isApproved, isFeatured, displayOrder } = req.body;

  if (!name || !message) {
    return ApiResponse.error(res, "Client name and message are required.", [], 400);
  }

  const testData = {
    name,
    designation: designation || "",
    company: company || "",
    message,
    rating: Number(rating) || 5,
    source: "admin",
    isApproved: isApproved === "true" || isApproved === true,
    isFeatured: isFeatured === "true" || isFeatured === true,
    displayOrder: Number(displayOrder) || 0,
    approvedBy: isApproved ? req.admin._id : null,
    approvedAt: isApproved ? new Date() : null
  };

  if (req.file) {
    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/testimonials", "image");
    testData.profileImage = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: name
    };
  }

  const testimonial = await Testimonial.create(testData);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_TESTIMONIAL",
    module: "testimonials",
    entityType: "Testimonial",
    entityId: testimonial._id,
    entityName: `Testimonial from ${testimonial.name}`,
    req
  });

  return ApiResponse.success(res, "Testimonial created successfully.", testimonial, 201);
});

const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) return ApiResponse.error(res, "Testimonial not found.", [], 404);

  const updateData = { ...req.body };

  if (req.file) {
    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/testimonials", "image");
    if (testimonial.profileImage?.publicId) {
      await deleteFileFromCloudinary(testimonial.profileImage.publicId, "image");
    }
    updateData.profileImage = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: updateData.name || testimonial.name
    };
  }

  const updated = await Testimonial.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_TESTIMONIAL",
    module: "testimonials",
    entityType: "Testimonial",
    entityId: updated._id,
    entityName: `Testimonial from ${updated.name}`,
    req
  });

  return ApiResponse.success(res, "Testimonial updated successfully.", updated);
});

const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) return ApiResponse.error(res, "Testimonial not found.", [], 404);

  if (testimonial.profileImage?.publicId) {
    await deleteFileFromCloudinary(testimonial.profileImage.publicId, "image");
  }

  await testimonial.deleteOne();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_TESTIMONIAL",
    module: "testimonials",
    entityType: "Testimonial",
    entityId: testimonial._id,
    entityName: `Testimonial from ${testimonial.name}`,
    req
  });

  return ApiResponse.success(res, "Testimonial deleted successfully.");
});

const toggleTestimonialApproval = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) return ApiResponse.error(res, "Testimonial not found.", [], 404);

  testimonial.isApproved = !testimonial.isApproved;
  if (testimonial.isApproved) {
    testimonial.approvedBy = req.admin._id;
    testimonial.approvedAt = new Date();
  }

  await testimonial.save();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: testimonial.isApproved ? "APPROVE_TESTIMONIAL" : "REJECT_TESTIMONIAL",
    module: "testimonials",
    entityType: "Testimonial",
    entityId: testimonial._id,
    entityName: `Testimonial from ${testimonial.name}`,
    req
  });

  return ApiResponse.success(res, `Testimonial approval updated to ${testimonial.isApproved}.`, testimonial);
});

module.exports = {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  toggleTestimonialApproval
};
