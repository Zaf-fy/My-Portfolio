const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema(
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
    excerpt: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    coverImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      altText: { type: String, default: "" }
    },
    category: {
      type: String,
      default: "General"
    },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "draft"
    },
    featured: {
      type: Boolean,
      default: false
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
    },
    publishedAt: {
      type: Date,
      default: null
    },
    scheduledAt: {
      type: Date,
      default: null
    },
    readingTime: {
      type: Number,
      default: 1
    },
    viewCount: {
      type: Number,
      default: 0
    },
    seo: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      keywords: [{ type: String }],
      ogImage: { type: String, default: "" }
    }
  },
  {
    timestamps: true
  }
);

blogSchema.index({ status: 1 });
blogSchema.index({ featured: 1 });
blogSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Blog", blogSchema, "blogs");
