const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Experience = require("../../models/Experience");
const { logActivity } = require("../../services/activityLogService");

const getExperiences = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Experiences retrieved (connecting mode).", []);
  }

  try {
    const experiences = await Experience.find().sort({ displayOrder: 1, startDate: -1 }).lean();
    return ApiResponse.success(res, "Experiences retrieved successfully.", experiences);
  } catch (err) {
    return ApiResponse.success(res, "Experiences retrieved (fallback mode).", []);
  }
});

const createExperience = asyncHandler(async (req, res) => {
  const { organisation, position, employmentType, location, startDate, endDate, currentlyWorking, description, responsibilities, achievements, technologies, displayOrder } = req.body;

  if (!organisation || !position || !startDate) {
    return ApiResponse.error(res, "Organisation, position, and start date are required.", [], 400);
  }

  const expData = {
    organisation,
    position,
    employmentType: employmentType || "Full-time",
    location: location || "",
    startDate,
    endDate: currentlyWorking ? null : endDate,
    currentlyWorking: currentlyWorking === "true" || currentlyWorking === true,
    description: description || "",
    displayOrder: Number(displayOrder) || 0,
    isActive: true
  };

  if (typeof responsibilities === "string") {
    try { expData.responsibilities = JSON.parse(responsibilities); } catch (e) {}
  } else if (Array.isArray(responsibilities)) expData.responsibilities = responsibilities;

  if (typeof achievements === "string") {
    try { expData.achievements = JSON.parse(achievements); } catch (e) {}
  } else if (Array.isArray(achievements)) expData.achievements = achievements;

  if (typeof technologies === "string") {
    try { expData.technologies = JSON.parse(technologies); } catch (e) {}
  } else if (Array.isArray(technologies)) expData.technologies = technologies;

  const experience = await Experience.create(expData);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_EXPERIENCE",
    module: "experiences",
    entityType: "Experience",
    entityId: experience._id,
    entityName: `${experience.position} at ${experience.organisation}`,
    req
  });

  return ApiResponse.success(res, "Experience created successfully.", experience, 201);
});

const updateExperience = asyncHandler(async (req, res) => {
  const experience = await Experience.findById(req.params.id);
  if (!experience) return ApiResponse.error(res, "Experience record not found.", [], 404);

  const updateData = { ...req.body };
  if (updateData.currentlyWorking === "true" || updateData.currentlyWorking === true) {
    updateData.currentlyWorking = true;
    updateData.endDate = null;
  }

  if (typeof updateData.responsibilities === "string") {
    try { updateData.responsibilities = JSON.parse(updateData.responsibilities); } catch (e) {}
  }
  if (typeof updateData.achievements === "string") {
    try { updateData.achievements = JSON.parse(updateData.achievements); } catch (e) {}
  }
  if (typeof updateData.technologies === "string") {
    try { updateData.technologies = JSON.parse(updateData.technologies); } catch (e) {}
  }

  const updated = await Experience.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_EXPERIENCE",
    module: "experiences",
    entityType: "Experience",
    entityId: updated._id,
    entityName: `${updated.position} at ${updated.organisation}`,
    req
  });

  return ApiResponse.success(res, "Experience updated successfully.", updated);
});

const deleteExperience = asyncHandler(async (req, res) => {
  const exp = await Experience.findByIdAndDelete(req.params.id);
  if (!exp) return ApiResponse.error(res, "Experience record not found.", [], 404);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_EXPERIENCE",
    module: "experiences",
    entityType: "Experience",
    entityId: exp._id,
    entityName: `${exp.position} at ${exp.organisation}`,
    req
  });

  return ApiResponse.success(res, "Experience record deleted successfully.");
});

module.exports = {
  getExperiences,
  createExperience,
  updateExperience,
  deleteExperience
};
