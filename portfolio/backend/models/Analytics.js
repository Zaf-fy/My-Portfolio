const mongoose = require("mongoose");

const analyticsSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      index: true
    },
    eventType: {
      type: String,
      enum: [
        "page_view",
        "project_view",
        "resume_download",
        "contact_submit",
        "external_link_click"
      ],
      required: true
    },
    pagePath: {
      type: String,
      default: "/"
    },
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      default: null
    },
    referrer: {
      type: String,
      default: ""
    },
    deviceType: {
      type: String,
      enum: ["desktop", "tablet", "mobile", "unknown"],
      default: "unknown"
    },
    browser: {
      type: String,
      default: ""
    },
    operatingSystem: {
      type: String,
      default: ""
    },
    country: {
      type: String,
      default: ""
    },
    ipHash: {
      type: String,
      default: ""
    },
    metadata: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  {
    timestamps: true
  }
);

analyticsSchema.index({ createdAt: -1 });
analyticsSchema.index({ eventType: 1 });
analyticsSchema.index({ pagePath: 1 });
analyticsSchema.index({ projectId: 1 });

module.exports = mongoose.model("Analytics", analyticsSchema, "analytics");
