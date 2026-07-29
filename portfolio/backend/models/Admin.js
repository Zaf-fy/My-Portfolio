const mongoose = require("mongoose");

const defaultPermissions = {
  dashboard: { view: true },
  profile: { view: true, edit: true },
  projects: { view: true, create: true, edit: true, delete: true, publish: true },
  skills: { view: true, create: true, edit: true, delete: true },
  experiences: { view: true, create: true, edit: true, delete: true },
  education: { view: true, create: true, edit: true, delete: true },
  services: { view: true, create: true, edit: true, delete: true },
  certificates: { view: true, create: true, edit: true, delete: true },
  blogs: { view: true, create: true, edit: true, delete: true, publish: true },
  testimonials: { view: true, create: true, edit: true, delete: true, approve: true },
  contacts: { view: true, edit: true, delete: true, export: true },
  settings: { view: true, edit: true },
  analytics: { view: true },
  activityLogs: { view: true },
  admins: { view: true, create: true, edit: true, delete: true }
};

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true,
      select: false
    },
    role: {
      type: String,
      enum: ["super_admin", "admin", "editor"],
      default: "admin"
    },
    permissions: {
      dashboard: { view: { type: Boolean, default: true } },
      profile: { view: { type: Boolean, default: true }, edit: { type: Boolean, default: true } },
      projects: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true }, publish: { type: Boolean, default: true } },
      skills: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true } },
      experiences: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true } },
      education: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true } },
      services: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true } },
      certificates: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true } },
      blogs: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true }, publish: { type: Boolean, default: true } },
      testimonials: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true }, approve: { type: Boolean, default: true } },
      contacts: { view: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true }, export: { type: Boolean, default: true } },
      settings: { view: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, publishHomepageTemplate: { type: Boolean, default: true } },
      analytics: { view: { type: Boolean, default: true } },
      activityLogs: { view: { type: Boolean, default: true } },
      admins: { view: { type: Boolean, default: true }, create: { type: Boolean, default: true }, edit: { type: Boolean, default: true }, delete: { type: Boolean, default: true } }
    },
    profileImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" }
    },
    isActive: {
      type: Boolean,
      default: true
    },
    failedLoginAttempts: {
      type: Number,
      default: 0
    },
    lockedUntil: {
      type: Date,
      default: null
    },
    lastLoginAt: {
      type: Date,
      default: null
    },
    lastLoginIpHash: {
      type: String,
      default: ""
    },
    passwordChangedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Admin", adminSchema, "admins");
