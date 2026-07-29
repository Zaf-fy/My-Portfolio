const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    profileKey: {
      type: String,
      default: "main-profile",
      unique: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    professionalTitles: [
      {
        type: String,
        trim: true
      }
    ],
    headline: {
      type: String,
      default: ""
    },
    shortBio: {
      type: String,
      default: ""
    },
    fullBio: {
      type: String,
      default: ""
    },
    email: {
      type: String,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      default: ""
    },
    location: {
      type: String,
      default: ""
    },
    availabilityStatus: {
      type: String,
      enum: ["available", "busy", "not_available"],
      default: "available"
    },
    profileImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      altText: { type: String, default: "Profile Image" }
    },
    resume: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      fileName: { type: String, default: "resume.pdf" }
    },
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" },
      portfolio: { type: String, default: "" }
    },
    statistics: {
      completedProjects: {
        type: Number,
        default: 0
      },
      technologiesUsed: {
        type: Number,
        default: 0
      },
      yearsExperience: {
        type: Number,
        default: 0
      }
    },
    isPublished: {
      type: Boolean,
      default: true
    },
    astralCharacterImage: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      altText: { type: String, default: "Astral Character Image" }
    },
    astralCharacterFocalX: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    },
    astralCharacterFocalY: {
      type: Number,
      default: 45,
      min: 0,
      max: 100
    },
    astralCharacterScale: {
      type: Number,
      default: 1,
      min: 0.8,
      max: 1.8
    },
    astralThemeMode: {
      type: String,
      enum: ["auto", "manual"],
      default: "auto"
    },
    astralPrimaryColour: {
      type: String,
      default: ""
    },
    astralSecondaryColour: {
      type: String,
      default: ""
    },
    astralBackgroundScene: {
      type: String,
      default: "celestial-islands"
    },
    astralFrameStyle: {
      type: String,
      default: "celestial-ring"
    },
    astralParticleIntensity: {
      type: String,
      enum: ["off", "low", "normal", "high"],
      default: "normal"
    },
    astralAnimationIntensity: {
      type: String,
      enum: ["off", "subtle", "normal", "cinematic"],
      default: "normal"
    },
    astralIntroEnabled: {
      type: Boolean,
      default: true
    },
    astralParallaxEnabled: {
      type: Boolean,
      default: true
    },
    astralSectionAnimationsEnabled: {
      type: Boolean,
      default: true
    },
    astralAmbientSoundEnabled: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Profile", profileSchema, "profiles");
