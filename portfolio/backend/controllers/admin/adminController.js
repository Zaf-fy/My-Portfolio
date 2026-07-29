const bcrypt = require("bcrypt");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Admin = require("../../models/Admin");
const { logActivity } = require("../../services/activityLogService");

// @desc    Get All Administrator Accounts
// @route   GET /api/admin/admins
// @access  Private (Super Admin)
const getAdmins = asyncHandler(async (req, res) => {
  const { search, role, page = 1, limit = 20 } = req.query;

  const query = {};
  if (role) query.role = role;

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { username: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [admins, total] = await Promise.all([
    Admin.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
    Admin.countDocuments(query)
  ]);

  return ApiResponse.success(res, "Administrators retrieved successfully.", {
    admins,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / Number(limit))
    }
  });
});

// @desc    Create New Admin Account
// @route   POST /api/admin/admins
// @access  Private (Super Admin)
const createAdminAccount = asyncHandler(async (req, res) => {
  const { name, username, email, password, role, permissions } = req.body;

  if (!name || !username || !email || !password) {
    return ApiResponse.error(res, "Name, username, email, and password are required.", [], 400);
  }

  const existingEmail = await Admin.findOne({ email: email.toLowerCase().trim() });
  if (existingEmail) return ApiResponse.error(res, "An account with this email address already exists.", [], 400);

  const existingUsername = await Admin.findOne({ username: username.toLowerCase().trim() });
  if (existingUsername) return ApiResponse.error(res, "An account with this username already exists.", [], 400);

  const hashedPassword = await bcrypt.hash(password, 12);

  const adminData = {
    name,
    username: username.toLowerCase().trim(),
    email: email.toLowerCase().trim(),
    password: hashedPassword,
    role: role || "admin",
    isActive: true
  };

  if (permissions) adminData.permissions = permissions;

  const newAdmin = await Admin.create(adminData);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_ADMIN",
    module: "admins",
    entityType: "Admin",
    entityId: newAdmin._id,
    entityName: newAdmin.name,
    req
  });

  const obj = newAdmin.toObject();
  delete obj.password;

  return ApiResponse.success(res, "Administrator account created successfully.", obj, 201);
});

// @desc    Update Admin Account / Permissions
// @route   PATCH /api/admin/admins/:id
// @access  Private (Super Admin)
const updateAdminAccount = asyncHandler(async (req, res) => {
  const adminToUpdate = await Admin.findById(req.params.id);
  if (!adminToUpdate) return ApiResponse.error(res, "Admin account not found.", [], 404);

  const updateData = { ...req.body };
  delete updateData.password; // Password cannot be updated via general PATCH

  if (updateData.email && updateData.email.toLowerCase() !== adminToUpdate.email) {
    const existing = await Admin.findOne({ email: updateData.email.toLowerCase(), _id: { $ne: adminToUpdate._id } });
    if (existing) return ApiResponse.error(res, "Email already in use by another account.", [], 400);
  }

  if (updateData.username && updateData.username.toLowerCase() !== adminToUpdate.username) {
    const existing = await Admin.findOne({ username: updateData.username.toLowerCase(), _id: { $ne: adminToUpdate._id } });
    if (existing) return ApiResponse.error(res, "Username already in use by another account.", [], 400);
  }

  const updatedAdmin = await Admin.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_ADMIN",
    module: "admins",
    entityType: "Admin",
    entityId: updatedAdmin._id,
    entityName: updatedAdmin.name,
    req
  });

  return ApiResponse.success(res, "Administrator account updated successfully.", updatedAdmin);
});

// @desc    Toggle Active Status
// @route   PATCH /api/admin/admins/:id/status
// @access  Private (Super Admin)
const toggleAdminStatus = asyncHandler(async (req, res) => {
  if (req.params.id === req.admin._id.toString()) {
    return ApiResponse.error(res, "You cannot deactivate your own logged-in account.", [], 400);
  }

  const adminToUpdate = await Admin.findById(req.params.id);
  if (!adminToUpdate) return ApiResponse.error(res, "Admin account not found.", [], 404);

  if (adminToUpdate.role === "super_admin" && adminToUpdate.isActive) {
    const activeSuperAdmins = await Admin.countDocuments({ role: "super_admin", isActive: true });
    if (activeSuperAdmins <= 1) {
      return ApiResponse.error(res, "Cannot deactivate the last active super administrator.", [], 400);
    }
  }

  adminToUpdate.isActive = !adminToUpdate.isActive;
  await adminToUpdate.save();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "TOGGLE_ADMIN_STATUS",
    module: "admins",
    entityType: "Admin",
    entityId: adminToUpdate._id,
    entityName: adminToUpdate.name,
    description: `Set status of ${adminToUpdate.name} to ${adminToUpdate.isActive ? "active" : "inactive"}.`,
    req
  });

  return ApiResponse.success(res, `Account status updated to ${adminToUpdate.isActive}.`, adminToUpdate);
});

// @desc    Reset Admin Password (by Super Admin)
// @route   POST /api/admin/admins/:id/reset-password
// @access  Private (Super Admin)
const resetAdminPassword = asyncHandler(async (req, res) => {
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 8) {
    return ApiResponse.error(res, "New password must be at least 8 characters long.", [], 400);
  }

  const adminToUpdate = await Admin.findById(req.params.id);
  if (!adminToUpdate) return ApiResponse.error(res, "Admin account not found.", [], 404);

  adminToUpdate.password = await bcrypt.hash(newPassword, 12);
  adminToUpdate.passwordChangedAt = new Date();
  await adminToUpdate.save();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "RESET_ADMIN_PASSWORD",
    module: "admins",
    entityType: "Admin",
    entityId: adminToUpdate._id,
    entityName: adminToUpdate.name,
    req
  });

  return ApiResponse.success(res, `Password for administrator ${adminToUpdate.name} reset successfully.`);
});

// @desc    Delete Admin Account
// @route   DELETE /api/admin/admins/:id
// @access  Private (Super Admin)
const deleteAdminAccount = asyncHandler(async (req, res) => {
  if (req.params.id === req.admin._id.toString()) {
    return ApiResponse.error(res, "You cannot delete your own logged-in super administrator account.", [], 400);
  }

  const adminToDelete = await Admin.findById(req.params.id);
  if (!adminToDelete) return ApiResponse.error(res, "Admin account not found.", [], 404);

  if (adminToDelete.role === "super_admin") {
    const countSuperAdmins = await Admin.countDocuments({ role: "super_admin" });
    if (countSuperAdmins <= 1) {
      return ApiResponse.error(res, "Cannot delete the last super administrator.", [], 400);
    }
  }

  await adminToDelete.deleteOne();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_ADMIN",
    module: "admins",
    entityType: "Admin",
    entityId: adminToDelete._id,
    entityName: adminToDelete.name,
    req
  });

  return ApiResponse.success(res, `Administrator account '${adminToDelete.name}' deleted successfully.`);
});

module.exports = {
  getAdmins,
  createAdminAccount,
  updateAdminAccount,
  toggleAdminStatus,
  resetAdminPassword,
  deleteAdminAccount
};
