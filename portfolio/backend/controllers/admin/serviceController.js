const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Service = require("../../models/Service");
const slugify = require("../../utils/slugify");
const { logActivity } = require("../../services/activityLogService");

const getServices = asyncHandler(async (req, res) => {
  const services = await Service.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
  return ApiResponse.success(res, "Services retrieved successfully.", services);
});

const createService = asyncHandler(async (req, res) => {
  const { title, shortDescription, fullDescription, icon, features, displayOrder } = req.body;
  if (!title || !shortDescription) {
    return ApiResponse.error(res, "Service title and short description are required.", [], 400);
  }

  let slug = slugify(title);
  const existing = await Service.findOne({ slug });
  if (existing) slug = `${slug}-${Date.now().toString().slice(-4)}`;

  const serviceData = {
    title,
    slug,
    shortDescription,
    fullDescription: fullDescription || "",
    icon: icon || "",
    displayOrder: Number(displayOrder) || 0,
    isActive: true
  };

  if (typeof features === "string") {
    try { serviceData.features = JSON.parse(features); } catch (e) {}
  } else if (Array.isArray(features)) serviceData.features = features;

  const service = await Service.create(serviceData);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_SERVICE",
    module: "services",
    entityType: "Service",
    entityId: service._id,
    entityName: service.title,
    req
  });

  return ApiResponse.success(res, "Service created successfully.", service, 201);
});

const updateService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) return ApiResponse.error(res, "Service not found.", [], 404);

  const updateData = { ...req.body };
  if (updateData.title && updateData.title !== service.title) {
    updateData.slug = slugify(updateData.title);
  }

  if (typeof updateData.features === "string") {
    try { updateData.features = JSON.parse(updateData.features); } catch (e) {}
  }

  const updated = await Service.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_SERVICE",
    module: "services",
    entityType: "Service",
    entityId: updated._id,
    entityName: updated.title,
    req
  });

  return ApiResponse.success(res, "Service updated successfully.", updated);
});

const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findByIdAndDelete(req.params.id);
  if (!service) return ApiResponse.error(res, "Service not found.", [], 404);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_SERVICE",
    module: "services",
    entityType: "Service",
    entityId: service._id,
    entityName: service.title,
    req
  });

  return ApiResponse.success(res, `Service '${service.title}' deleted successfully.`);
});

module.exports = {
  getServices,
  createService,
  updateService,
  deleteService
};
