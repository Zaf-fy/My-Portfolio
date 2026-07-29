const ApiResponse = require("../utils/apiResponse");

const verifyCsrfToken = (req, res, next) => {
  // Safe methods do not require CSRF token
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return next();
  }

  // If request uses Bearer token in header, CSRF token is not strictly required
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    return next();
  }

  const clientCsrfToken = req.headers["x-csrf-token"] || req.headers["x-xsrf-token"];
  const cookieCsrfToken = req.cookies?.csrfToken;

  if (!cookieCsrfToken || !clientCsrfToken || clientCsrfToken !== cookieCsrfToken) {
    return ApiResponse.error(res, "Invalid or missing CSRF token.", [], 403);
  }

  next();
};

module.exports = verifyCsrfToken;
