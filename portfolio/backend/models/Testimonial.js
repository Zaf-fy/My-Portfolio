const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    designation: {
      type: String,
      default: ""
    },
    company: {
      type: String,
      default: ""
    },
    message: {
      type: String,
      required: true,
      maxlength: 1000
    },
    profileImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      altText: { type: String, default: "Client Avatar" }
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5
    },
    source: {
      type: String,
      enum: ["admin", "public_submission"],
      default: "admin"
    },
    isApproved: {
      type: Boolean,
      default: false
    },
    isFeatured: {
      type: Boolean,
      default: false
    },
    displayOrder: {
      type: Number,
      default: 0
    },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
    },
    approvedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

testimonialSchema.index({ isApproved: 1 });
testimonialSchema.index({ isFeatured: 1 });
testimonialSchema.index({ displayOrder: 1 });

module.exports = mongoose.model("Testimonial", testimonialSchema, "testimonials");
