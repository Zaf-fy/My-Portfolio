const mongoose = require("mongoose");

const experienceSchema = new mongoose.Schema(
  {
    organisation: {
      type: String,
      required: true,
      trim: true
    },
    position: {
      type: String,
      required: true,
      trim: true
    },
    employmentType: {
      type: String,
      enum: [
        "Full-time",
        "Part-time",
        "Internship",
        "Freelance",
        "Contract",
        "Self-employed"
      ],
      default: "Full-time"
    },
    location: {
      type: String,
      default: ""
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      default: null
    },
    currentlyWorking: {
      type: Boolean,
      default: false
    },
    description: {
      type: String,
      default: ""
    },
    responsibilities: [
      {
        type: String
      }
    ],
    achievements: [
      {
        type: String
      }
    ],
    technologies: [
      {
        type: String
      }
    ],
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

module.exports = mongoose.model("Experience", experienceSchema, "experiences");
