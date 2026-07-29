const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    shortDescription: {
      type: String,
      required: true
    },
    fullDescription: {
      type: String,
      default: ""
    },
    businessProblem: {
      type: String,
      default: ""
    },
    solution: {
      type: String,
      default: ""
    },
    category: {
      type: String,
      enum: ["Full Stack", "Frontend", "Backend", "Mobile", "Other"],
      default: "Full Stack"
    },
    technologies: [
      {
        name: { type: String, required: true },
        icon: { type: String, default: "" }
      }
    ],
    features: [
      {
        title: { type: String, default: "" },
        description: { type: String, default: "" }
      }
    ],
    challenges: [
      {
        title: { type: String, default: "" },
        description: { type: String, default: "" },
        solution: { type: String, default: "" }
      }
    ],
    coverImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      altText: { type: String, default: "" }
    },
    screenshots: [
      {
        url: { type: String, default: "" },
        publicId: { type: String, default: "" },
        altText: { type: String, default: "" },
        displayOrder: { type: Number, default: 0 }
      }
    ],
    githubUrl: {
      type: String,
      default: ""
    },
    liveUrl: {
      type: String,
      default: ""
    },
    databaseUsed: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft"
    },
    developmentStatus: {
      type: String,
      enum: ["planning", "in_progress", "completed", "maintenance"],
      default: "completed"
    },
    featured: {
      type: Boolean,
      default: false
    },
    displayOrder: {
      type: Number,
      default: 0
    },
    projectDate: {
      type: Date,
      default: null
    },
    viewCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

projectSchema.index({ status: 1 });
projectSchema.index({ featured: 1 });
projectSchema.index({ displayOrder: 1 });

module.exports = mongoose.model("Project", projectSchema, "projects");
