const ApiResponse = require("../utils/apiResponse");

const requireRole = (...roles) => {
  return (req, res, next) => {
    const admin = req.admin;

    if (!admin) {
      return ApiResponse.error(res, "Authentication required.", [], 401);
    }

    if (!roles.includes(admin.role)) {
      return ApiResponse.error(
        res,
        `Access denied: Restricted to ${roles.join(" or ")} role only.`,
        [],
        403
      );
    }

    next();
  };
};

module.exports = requireRole;
