const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const ActivityLog = require("../../models/ActivityLog");

// @desc    Get Activity Logs (Admin)
// @route   GET /api/admin/activity-logs
// @access  Private
const getActivityLogs = asyncHandler(async (req, res) => {
  const { module: moduleName, action, status, search, page = 1, limit = 25 } = req.query;

  const query = {};

  if (moduleName) query.module = moduleName;
  if (action) query.action = action;
  if (status) query.status = status;

  if (search) {
    query.$or = [
      { adminName: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
      { entityName: { $regex: search, $options: "i" } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [logs, total] = await Promise.all([
    ActivityLog.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
    ActivityLog.countDocuments(query)
  ]);

  return ApiResponse.success(res, "Activity logs retrieved successfully.", {
    logs,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / Number(limit))
    }
  });
});

// @desc    Clear Old Activity Logs (Super Admin Only)
// @route   DELETE /api/admin/activity-logs/clear
// @access  Private (Super Admin)
const clearOldActivityLogs = asyncHandler(async (req, res) => {
  const { days = 90 } = req.body;
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - Number(days));

  const result = await ActivityLog.deleteMany({ createdAt: { $lt: cutoffDate } });

  return ApiResponse.success(res, `Cleared ${result.deletedCount} activity logs older than ${days} days.`);
});

module.exports = {
  getActivityLogs,
  clearOldActivityLogs
};
