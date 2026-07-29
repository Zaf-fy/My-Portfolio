const mongoose = require("mongoose");

const siteSettingSchema = new mongoose.Schema(
  {
    settingKey: {
      type: String,
      default: "main-settings",
      unique: true
    },
    siteTitle: {
      type: String,
      default: "My Portfolio"
    },
    siteDescription: {
      type: String,
      default: ""
    },
    logo: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" },
      altText: { type: String, default: "Logo" }
    },
    favicon: {
      url: { type: String, default: "" },
      publicId: { type: String, default: "" }
    },
    defaultTheme: {
      type: String,
      enum: ["light", "dark", "system"],
      default: "system"
    },
    maintenanceMode: {
      type: Boolean,
      default: false
    },
    contactEmail: {
      type: String,
      default: ""
    },
    contactPhone: {
      type: String,
      default: ""
    },
    seo: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      keywords: [{ type: String }],
      ogImage: { type: String, default: "" }
    },
    socialLinks: {
      github: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" }
    },
    experienceSettings: {
      animationIntensity: {
        type: String,
        enum: ["off", "low", "medium", "high"],
        default: "medium"
      },
      enableSmoothScroll: { type: Boolean, default: true },
      enablePageTransitions: { type: Boolean, default: true },
      enableThreeHero: { type: Boolean, default: true },
      enableParticles: { type: Boolean, default: true },
      enableCustomCursor: { type: Boolean, default: true },
      enableCursorSpotlight: { type: Boolean, default: true },
      enableMagneticButtons: { type: Boolean, default: true },
      enableCardTilt: { type: Boolean, default: true },
      enableImageParallax: { type: Boolean, default: true },
      enableAnimatedStatistics: { type: Boolean, default: true },
      enableScrollProgress: { type: Boolean, default: true },
      threeHeroStyle: {
        type: String,
        enum: ["developer_workspace", "technology_orbit", "abstract_network", "minimal_geometry"],
        default: "developer_workspace"
      },
      particleDensity: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
      },
      cursorStyle: {
        type: String,
        enum: ["dot", "ring", "spotlight", "combined"],
        default: "combined"
      }
    },
    blogSettings: {
      enabled: { type: Boolean, default: true },
      postsPerPage: { type: Number, default: 9 },
      showReadingTime: { type: Boolean, default: true },
      showShareButtons: { type: Boolean, default: true },
      showNewsletter: { type: Boolean, default: true }
    },
    testimonialSettings: {
      enabled: { type: Boolean, default: true },
      allowPublicSubmission: { type: Boolean, default: true },
      showRatings: { type: Boolean, default: true }
    },
    certificateSettings: {
      enabled: { type: Boolean, default: true },
      expiryWarningEnabled: { type: Boolean, default: true },
      warningDays: { type: Number, default: 30 }
    },
    resumeSettings: {
      downloadEnabled: { type: Boolean, default: true },
      trackDownloads: { type: Boolean, default: true },
      downloadButtonText: { type: String, default: "Download Résumé" }
    },
    seoSettings: {
      allowIndexing: { type: Boolean, default: true },
      canonicalBaseUrl: { type: String, default: "" },
      defaultTitle: { type: String, default: "Mushraf Mohamed | Portfolio" },
      defaultDescription: { type: String, default: "Full-Stack Web Developer & Software Engineer" },
      defaultOgImage: { type: String, default: "" }
    },
    notificationSettings: {
      enabled: { type: Boolean, default: true },
      notifyAdminOnContact: { type: Boolean, default: true },
      sendContactAcknowledgement: { type: Boolean, default: true },
      notifyAdminOnTestimonial: { type: Boolean, default: true },
      sendTestimonialAcknowledgement: { type: Boolean, default: true },
      notifyOnResumeDownload: { type: Boolean, default: false },
      notifyOnBlogPublish: { type: Boolean, default: false },
      adminRecipients: [{ type: String }],
      replyToEmail: { type: String, default: "" }
    },
    analyticsSettings: {
      enabled: { type: Boolean, default: true },
      trackPageViews: { type: Boolean, default: true },
      trackDownloads: { type: Boolean, default: true },
      trackExternalLinks: { type: Boolean, default: true },
      retentionDays: { type: Number, default: 365 }
    },
    homePageTemplateSettings: {
      activeTemplate: {
        type: String,
        enum: ["classic", "terminal", "astral"],
        default: "classic"
      },
      draftTemplate: {
        type: String,
        enum: ["classic", "terminal", "astral"],
        default: "classic"
      },
      previousTemplate: {
        type: String,
        enum: ["classic", "terminal", "astral"],
        default: "classic"
      },
      fallbackTemplate: {
        type: String,
        enum: ["classic"],
        default: "classic"
      },
      terminalEnabled: {
        type: Boolean,
        default: true
      },
      astralEnabled: {
        type: Boolean,
        default: true
      },
      publishedAt: {
        type: Date,
        default: null
      },
      publishedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        default: null
      },
      lastChangedAt: {
        type: Date,
        default: null
      },
      lastChangedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
        default: null
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("SiteSetting", siteSettingSchema, "siteSettings");
