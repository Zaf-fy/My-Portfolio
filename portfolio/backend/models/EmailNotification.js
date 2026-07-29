const mongoose = require("mongoose");

const emailNotificationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: [
        "contact_admin_alert",
        "contact_acknowledgement",
        "contact_reply",
        "testimonial_admin_alert",
        "testimonial_acknowledgement",
        "testimonial_approved",
        "testimonial_rejected",
        "resume_download_alert",
        "blog_published",
        "system_alert"
      ],
      required: true
    },
    recipient: {
      type: String,
      required: true,
      trim: true
    },
    subject: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["pending", "processing", "sent", "failed", "cancelled"],
      default: "pending"
    },
    provider: {
      type: String,
      default: "smtp"
    },
    relatedEntityType: {
      type: String,
      default: ""
    },
    relatedEntityId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null
    },
    attemptCount: {
      type: Number,
      default: 0
    },
    maxAttempts: {
      type: Number,
      default: 3
    },
    lastAttemptAt: {
      type: Date,
      default: null
    },
    sentAt: {
      type: Date,
      default: null
    },
    errorMessage: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("EmailNotification", emailNotificationSchema, "emailNotifications");
