const mongoose = require("mongoose");

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    category: {
      type: String,
      enum: [
        "Frontend",
        "Backend",
        "Database",
        "Programming Language",
        "Tools",
        "Deployment",
        "Other"
      ],
      required: true
    },
    level: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced", "Currently Learning"],
      default: "Intermediate"
    },
    icon: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    relatedProjectCount: {
      type: Number,
      default: 0
    },
    displayOrder: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Skill", skillSchema, "skills");
