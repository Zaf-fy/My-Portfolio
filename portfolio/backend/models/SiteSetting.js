const mongoose = require("mongoose");

const astralBackgroundSectionSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true },
    desktopImageUrl: { type: String, default: "" },
    desktopImagePublicId: { type: String, default: "" },
    mobileImageUrl: { type: String, default: "" },
    mobileImagePublicId: { type: String, default: "" },
    focalX: { type: Number, default: 50, min: 0, max: 100 },
    focalY: { type: Number, default: 50, min: 0, max: 100 },
    mobileFocalX: { type: Number, default: 50, min: 0, max: 100 },
    mobileFocalY: { type: Number, default: 50, min: 0, max: 100 },
    scale: { type: Number, default: 1, min: 1, max: 1.5 },
    mobileScale: { type: Number, default: 1, min: 1, max: 1.5 },
    overlayOpacity: { type: Number, default: 0.3, min: 0, max: 0.85 },
    overlayColour: { type: String, default: "#050816" },
    brightness: { type: Number, default: 0.8, min: 0.4, max: 1.2 },
    saturation: { type: Number, default: 1, min: 0.5, max: 1.4 },
    blur: { type: Number, default: 0, min: 0, max: 8 },
    parallaxStrength: { type: Number, default: 4, min: 0, max: 12 },
    animationType: {
      type: String,
      enum: [
        "none",
        "slow-drift",
        "slow-zoom",
        "parallax",
        "portal-pulse",
        "star-twinkle",
        "light-sweep"
      ],
      default: "slow-drift"
    },
    animationSpeed: {
      type: String,
      enum: ["slow", "normal", "cinematic"],
      default: "slow"
    },
    imageFit: {
      type: String,
      enum: ["cover", "contain"],
      default: "cover"
    }
  },
  { _id: false }
);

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
    },
    astralBackgrounds: {
      hero: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-hero-floating-kingdom.png", overlayOpacity: 0.28, brightness: 0.88, animationType: "slow-drift", parallaxStrength: 8 }) },
      about: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-about-observatory.png", overlayOpacity: 0.52, brightness: 0.72, animationType: "none", parallaxStrength: 3 }) },
      abilities: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-abilities-crystal-temple.png", focalX: 45, overlayOpacity: 0.50, brightness: 0.74, animationType: "portal-pulse", parallaxStrength: 4 }) },
      projects: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-projects-mystical-citadel.png", focalY: 52, overlayOpacity: 0.56, brightness: 0.70, animationType: "star-twinkle", parallaxStrength: 3 }) },
      journey: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-journey-starfall-path.png", overlayOpacity: 0.48, brightness: 0.76, animationType: "light-sweep", parallaxStrength: 4 }) },
      achievements: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-achievements-palace-hall.png", overlayOpacity: 0.58, brightness: 0.68, animationType: "none", parallaxStrength: 2 }) },
      constellation: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-constellation-star-map.png", focalY: 48, overlayOpacity: 0.32, brightness: 0.82, animationType: "star-twinkle", parallaxStrength: 2 }) },
      contact: { type: astralBackgroundSectionSchema, default: () => ({ desktopImageUrl: "/assets/astral/backgrounds/astral-contact-portal-courtyard.png", overlayOpacity: 0.40, brightness: 0.78, animationType: "portal-pulse", parallaxStrength: 4 }) }
    },
    astralCloudTransitionEnabled: {
      type: Boolean,
      default: true
    },
    astralRegionArrivalEnabled: {
      type: Boolean,
      default: true
    },
    astralHeroPortalEnabled: {
      type: Boolean,
      default: false
    },
    astralHeroPortalFrameUrl: {
      type: String,
      default: ""
    },
    astralHeroPortalFramePublicId: {
      type: String,
      default: ""
    },
    astralHeroPortalFrameName: {
      type: String,
      default: ""
    },
    astralHeroPortalScale: {
      type: Number,
      default: 1.20,
      min: 0.7,
      max: 1.5
    },
    astralHeroPortalX: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    },
    astralHeroPortalY: {
      type: Number,
      default: 46,
      min: 0,
      max: 100
    },
    astralHeroPortalOpacity: {
      type: Number,
      default: 1.0,
      min: 0.2,
      max: 1
    },
    astralHeroPortalRotation: {
      type: Number,
      default: 0,
      min: -20,
      max: 20
    },
    astralHeroPortalBlendMode: {
      type: String,
      enum: ["normal", "screen"],
      default: "normal"
    },
    astralHeroPortalGlowEnabled: {
      type: Boolean,
      default: true
    },
    astralHeroCharacterScale: {
      type: Number,
      default: 1.12,
      min: 0.7,
      max: 1.6
    },
    astralHeroCharacterX: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    },
    astralHeroCharacterY: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    },

    // Composite Portrait Fields
    astralHeroCompositeEnabled: {
      type: Boolean,
      default: false
    },
    astralHeroCompositeImageUrl: {
      type: String,
      default: ""
    },
    astralHeroCompositeImagePublicId: {
      type: String,
      default: ""
    },
    astralHeroCompositeImageWidth: {
      type: Number,
      default: 1600
    },
    astralHeroCompositeImageHeight: {
      type: Number,
      default: 1600
    },
    astralHeroCompositeGeneratedAt: {
      type: Date,
      default: null
    },
    astralHeroComposerCanvasWidth: {
      type: Number,
      default: 1600
    },
    astralHeroComposerCanvasHeight: {
      type: Number,
      default: 1600
    },
    astralHeroComposerPortalX: {
      type: Number,
      default: 800
    },
    astralHeroComposerPortalY: {
      type: Number,
      default: 720
    },
    astralHeroComposerPortalScale: {
      type: Number,
      default: 1.0
    },
    astralHeroComposerPortalRotation: {
      type: Number,
      default: 0
    },
    astralHeroComposerPortalOpacity: {
      type: Number,
      default: 1.0
    },
    astralHeroComposerCharacterX: {
      type: Number,
      default: 800
    },
    astralHeroComposerCharacterY: {
      type: Number,
      default: 920
    },
    astralHeroComposerCharacterScale: {
      type: Number,
      default: 1.0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("SiteSetting", siteSettingSchema, "siteSettings");
