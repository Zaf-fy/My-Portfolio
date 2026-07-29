const mongoose = require("mongoose");

const educationSchema = new mongoose.Schema(
  {
    institution: {
      type: String,
      required: true,
      trim: true
    },
    degree: {
      type: String,
      required: true
    },
    fieldOfStudy: {
      type: String,
      default: ""
    },
    studyMode: {
      type: String,
      enum: ["Regular", "Distance Education", "Online", "Part-time"],
      default: "Regular"
    },
    startDate: {
      type: Date,
      default: null
    },
    endDate: {
      type: Date,
      default: null
    },
    currentlyStudying: {
      type: Boolean,
      default: false
    },
    grade: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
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

module.exports = mongoose.model("Education", educationSchema, "education");
