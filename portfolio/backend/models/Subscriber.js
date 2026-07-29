const mongoose = require("mongoose");

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    name: {
      type: String,
      default: ""
    },
    status: {
      type: String,
      enum: ["pending", "active", "unsubscribed", "blocked"],
      default: "active"
    },
    source: {
      type: String,
      default: "portfolio"
    },
    unsubscribeTokenHash: {
      type: String,
      default: ""
    },
    subscribedAt: {
      type: Date,
      default: Date.now
    },
    unsubscribedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Subscriber", subscriberSchema, "subscribers");
