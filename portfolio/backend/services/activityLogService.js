const crypto = require("crypto");
const ActivityLog = require("../models/ActivityLog");

const logActivity = async ({
  admin = null,
  adminName = "",
  action,
  module,
  entityType = "",
  entityId = null,
  entityName = "",
  description = "",
  changes = {},
  status = "success",
  req = null
}) => {
  try {
    let ipHash = "";
    let userAgent = "";

    if (req) {
      const rawIp = req.ip || req.headers["x-forwarded-for"] || "";
      const hashSecret = process.env.ANALYTICS_HASH_SECRET || "default_secret";
      ipHash = rawIp ? crypto.createHmac("sha256", hashSecret).update(rawIp).digest("hex") : "";
      userAgent = req.headers["user-agent"] || "";
    }

    // Sanitize sensitive fields from changes
    const safeChanges = JSON.parse(JSON.stringify(changes || {}));
    if (safeChanges.password) delete safeChanges.password;
    if (safeChanges.newPassword) delete safeChanges.newPassword;
    if (safeChanges.oldPassword) delete safeChanges.oldPassword;
    if (safeChanges.token) delete safeChanges.token;

    await ActivityLog.create({
      admin,
      adminName: adminName || (req?.admin?.name || "System"),
      action,
      module,
      entityType,
      entityId,
      entityName,
      description,
      changes: safeChanges,
      status,
      ipHash,
      userAgent
    });
  } catch (err) {
    console.error("Activity logging error:", err.message);
  }
};

module.exports = {
  logActivity
};
