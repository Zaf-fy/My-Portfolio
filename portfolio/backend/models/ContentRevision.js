const mongoose = require("mongoose");

const contentRevisionSchema = new mongoose.Schema(
  {
    contentType: {
      type: String,
      enum: ["blog", "project", "profile", "siteSettings"],
      required: true
    },
    contentId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      index: true
    },
    version: {
      type: Number,
      required: true
    },
    snapshot: {
      type: mongoose.Schema.Types.Mixed,
      required: true
    },
    changedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      required: true
    },
    changeSummary: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("ContentRevision", contentRevisionSchema, "contentRevisions");
