const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
  {
    admin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
    },
    adminName: {
      type: String,
      default: ""
    },
    action: {
      type: String,
      required: true
    },
    module: {
      type: String,
      required: true
    },
    entityType: {
      type: String,
      default: ""
    },
    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    },
    entityName: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    changes: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    status: {
      type: String,
      enum: ["success", "failed"],
      default: "success"
    },
    ipHash: {
      type: String,
      default: ""
    },
    userAgent: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

activityLogSchema.index({ createdAt: -1 });
activityLogSchema.index({ module: 1 });
activityLogSchema.index({ admin: 1 });

module.exports = mongoose.model("ActivityLog", activityLogSchema, "activityLogs");
