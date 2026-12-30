const mongoose = require("mongoose");

const astralBackgroundAssetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    originalFilename: {
      type: String,
      default: ""
    },
    imageUrl: {
      type: String,
      required: true
    },
    publicId: {
      type: String,
      default: ""
    },
    width: {
      type: Number,
      default: 1920
    },
    height: {
      type: Number,
      default: 1080
    },
    fileSize: {
      type: Number,
      default: 0
    },
    format: {
      type: String,
      default: "png"
    },
    uploadedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Admin",
      default: null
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

module.exports = mongoose.model(
  "AstralBackgroundAsset",
  astralBackgroundAssetSchema,
  "astralBackgroundAssets"
);
