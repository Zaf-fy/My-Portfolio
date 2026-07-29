const ApiResponse = require("../utils/apiResponse");

const requirePermission = (moduleName, action = "view") => {
  return (req, res, next) => {
    const admin = req.admin;

    if (!admin) {
      return ApiResponse.error(res, "Authentication required.", [], 401);
    }

    // Super Admin has unrestricted permissions
    if (admin.role === "super_admin") {
      return next();
    }

    const modulePermissions = admin.permissions?.[moduleName];

    if (!modulePermissions || !modulePermissions[action]) {
      return ApiResponse.error(
        res,
        `Access denied: You do not have '${action}' permission for '${moduleName}'.`,
        [],
        403
      );
    }

    next();
  };
};

module.exports = requirePermission;
