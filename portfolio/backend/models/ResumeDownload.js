const mongoose = require("mongoose");

const resumeDownloadSchema = new mongoose.Schema(
  {
    sessionId: {
      type: String,
      default: "",
      index: true
    },
    visitorIdHash: {
      type: String,
      default: ""
    },
    resumeVersion: {
      type: String,
      default: "1.0"
    },
    fileName: {
      type: String,
      default: "resume.pdf"
    },
    pagePath: {
      type: String,
      default: "/"
    },
    referrer: {
      type: String,
      default: "direct"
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
    status: {
      type: String,
      enum: ["requested", "completed", "failed"],
      default: "completed"
    },
    failureReason: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("ResumeDownload", resumeDownloadSchema, "resumeDownloads");
