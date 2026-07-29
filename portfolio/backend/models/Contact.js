const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      default: ""
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    projectType: {
      type: String,
      enum: [
        "Full Stack Application",
        "Frontend Development",
        "Backend Development",
        "Admin Dashboard",
        "Database Integration",
        "Existing System Enhancement",
        "Other"
      ],
      default: "Other"
    },
    budgetRange: {
      type: String,
      default: ""
    },
    message: {
      type: String,
      required: true,
      maxlength: 3000
    },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived", "spam"],
      default: "new"
    },
    adminNotes: {
      type: String,
      default: ""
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

module.exports = mongoose.model("Contact", contactSchema, "contacts");
