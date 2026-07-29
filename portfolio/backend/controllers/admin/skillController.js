const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Skill = require("../../models/Skill");
const slugify = require("../../utils/slugify");
const { logActivity } = require("../../services/activityLogService");

const getSkills = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Skills retrieved (connecting mode).", []);
  }

  try {
    const { category, level } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (level) filter.level = level;

    const skills = await Skill.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return ApiResponse.success(res, "Skills retrieved successfully.", skills);
  } catch (err) {
    return ApiResponse.success(res, "Skills retrieved (fallback mode).", []);
  }
});

const createSkill = asyncHandler(async (req, res) => {
  const { name, category, level, icon, description, relatedProjectCount, displayOrder } = req.body;
  if (!name || !category) {
    return ApiResponse.error(res, "Skill name and category are required.", [], 400);
  }

  let slug = slugify(name);
  const existing = await Skill.findOne({ slug });
  if (existing) slug = `${slug}-${Date.now().toString().slice(-4)}`;

  const skill = await Skill.create({
    name,
    slug,
    category,
    level: level || "Intermediate",
    icon: icon || "",
    description: description || "",
    relatedProjectCount: Number(relatedProjectCount) || 0,
    displayOrder: Number(displayOrder) || 0,
    isActive: true
  });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_SKILL",
    module: "skills",
    entityType: "Skill",
    entityId: skill._id,
    entityName: skill.name,
    req
  });

  return ApiResponse.success(res, "Skill created successfully.", skill, 201);
});

const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) return ApiResponse.error(res, "Skill not found.", [], 404);

  const updateData = { ...req.body };
  if (updateData.name && updateData.name !== skill.name) {
    updateData.slug = slugify(updateData.name);
  }

  const updated = await Skill.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_SKILL",
    module: "skills",
    entityType: "Skill",
    entityId: updated._id,
    entityName: updated.name,
    req
  });

  return ApiResponse.success(res, "Skill updated successfully.", updated);
});

const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) return ApiResponse.error(res, "Skill not found.", [], 404);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_SKILL",
    module: "skills",
    entityType: "Skill",
    entityId: skill._id,
    entityName: skill.name,
    req
  });

  return ApiResponse.success(res, `Skill '${skill.name}' deleted successfully.`);
});

const toggleSkillStatus = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) return ApiResponse.error(res, "Skill not found.", [], 404);

  skill.isActive = !skill.isActive;
  await skill.save();

  return ApiResponse.success(res, `Skill active status updated to ${skill.isActive}.`, skill);
});

const reorderSkills = asyncHandler(async (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items)) return ApiResponse.error(res, "Items array required.", [], 400);

  const bulkOps = items.map((item) => ({
    updateOne: {
      filter: { _id: item.id },
      update: { displayOrder: item.displayOrder }
    }
  }));

  await Skill.bulkWrite(bulkOps);
  return ApiResponse.success(res, "Skills reordered successfully.");
});

module.exports = {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  toggleSkillStatus,
  reorderSkills
};
