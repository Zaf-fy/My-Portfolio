const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Education = require("../../models/Education");
const { logActivity } = require("../../services/activityLogService");

const getEducation = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Education records retrieved (connecting mode).", []);
  }

  try {
    const educationList = await Education.find().sort({ displayOrder: 1, startDate: -1 }).lean();
    return ApiResponse.success(res, "Education records retrieved successfully.", educationList);
  } catch (err) {
    return ApiResponse.success(res, "Education records retrieved (fallback mode).", []);
  }
});

const createEducation = asyncHandler(async (req, res) => {
  const { institution, degree, fieldOfStudy, studyMode, startDate, endDate, currentlyStudying, grade, description, displayOrder } = req.body;

  if (!institution || !degree) {
    return ApiResponse.error(res, "Institution and degree are required.", [], 400);
  }

  const edu = await Education.create({
    institution,
    degree,
    fieldOfStudy: fieldOfStudy || "",
    studyMode: studyMode || "Regular",
    startDate: startDate || null,
    endDate: currentlyStudying ? null : endDate,
    currentlyStudying: currentlyStudying === "true" || currentlyStudying === true,
    grade: grade || "",
    description: description || "",
    displayOrder: Number(displayOrder) || 0,
    isActive: true
  });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_EDUCATION",
    module: "education",
    entityType: "Education",
    entityId: edu._id,
    entityName: `${edu.degree} at ${edu.institution}`,
    req
  });

  return ApiResponse.success(res, "Education record created successfully.", edu, 201);
});

const updateEducation = asyncHandler(async (req, res) => {
  const edu = await Education.findById(req.params.id);
  if (!edu) return ApiResponse.error(res, "Education record not found.", [], 404);

  const updateData = { ...req.body };
  if (updateData.currentlyStudying === "true" || updateData.currentlyStudying === true) {
    updateData.currentlyStudying = true;
    updateData.endDate = null;
  }

  const updated = await Education.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_EDUCATION",
    module: "education",
    entityType: "Education",
    entityId: updated._id,
    entityName: `${updated.degree} at ${updated.institution}`,
    req
  });

  return ApiResponse.success(res, "Education record updated successfully.", updated);
});

const deleteEducation = asyncHandler(async (req, res) => {
  const edu = await Education.findByIdAndDelete(req.params.id);
  if (!edu) return ApiResponse.error(res, "Education record not found.", [], 404);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_EDUCATION",
    module: "education",
    entityType: "Education",
    entityId: edu._id,
    entityName: `${edu.degree} at ${edu.institution}`,
    req
  });

  return ApiResponse.success(res, "Education record deleted successfully.");
});

module.exports = {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation
};
