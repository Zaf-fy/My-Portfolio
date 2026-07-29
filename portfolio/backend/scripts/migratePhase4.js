const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {}

dotenv.config({ path: path.join(__dirname, "../.env") });

// Import all 19 Mongoose Models
const Admin = require("../models/Admin");
const Profile = require("../models/Profile");
const Project = require("../models/Project");
const Skill = require("../models/Skill");
const Experience = require("../models/Experience");
const Education = require("../models/Education");
const Service = require("../models/Service");
const Certificate = require("../models/Certificate");
const Blog = require("../models/Blog");
const Contact = require("../models/Contact");
const Testimonial = require("../models/Testimonial");
const SiteSetting = require("../models/SiteSetting");
const Analytics = require("../models/Analytics");
const ActivityLog = require("../models/ActivityLog");
const EmailNotification = require("../models/EmailNotification");
const ResumeDownload = require("../models/ResumeDownload");
const ContentRevision = require("../models/ContentRevision");
const Subscriber = require("../models/Subscriber");
const SeoRedirect = require("../models/SeoRedirect");

const phase4Collections = [
  "admins",
  "profiles",
  "projects",
  "skills",
  "experiences",
  "education",
  "services",
  "certificates",
  "blogs",
  "contacts",
  "testimonials",
  "siteSettings",
  "analytics",
  "activityLogs",
  "emailNotifications",
  "resumeDownloads",
  "contentRevisions",
  "subscribers",
  "seoRedirects"
];

const migratePhase4 = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.error("MongoDB Atlas connection string is missing.");
    process.exit(1);
  }

  if (mongoURI.includes("localhost") || mongoURI.includes("127.0.0.1")) {
    console.error("FATAL: Local MongoDB URI detected. Migration must connect strictly to MongoDB Atlas cloud database portfolio_db.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: "portfolio_db" });
    const db = mongoose.connection.db;

    console.log("Connected to MongoDB Atlas.");
    console.log(`Database confirmed: ${db.databaseName}\n`);

    console.log("Existing Phase 1–3 data preserved.");

    // Ensure collections exist
    const existingCollectionsObj = await db.listCollections().toArray();
    const existingNames = existingCollectionsObj.map((c) => c.name);

    for (const name of phase4Collections) {
      if (!existingNames.includes(name)) {
        await db.createCollection(name);
        console.log(`Created collection: ${name}`);
      } else {
        console.log(`Collection already exists: ${name}`);
      }
    }

    // Synchronize indexes for all 19 models
    console.log("\nSynchronizing Phase 4 indexes...");
    await Promise.all([
      Admin.syncIndexes(),
      Profile.syncIndexes(),
      Project.syncIndexes(),
      Skill.syncIndexes(),
      Experience.syncIndexes(),
      Education.syncIndexes(),
      Service.syncIndexes(),
      Certificate.syncIndexes(),
      Blog.syncIndexes(),
      Contact.syncIndexes(),
      Testimonial.syncIndexes(),
      SiteSetting.syncIndexes(),
      Analytics.syncIndexes(),
      ActivityLog.syncIndexes(),
      EmailNotification.syncIndexes(),
      ResumeDownload.syncIndexes(),
      ContentRevision.syncIndexes(),
      Subscriber.syncIndexes(),
      SeoRedirect.syncIndexes()
    ]);
    console.log("Phase 4 indexes synchronised.");

    // Update siteSettings with Phase 4 defaults safely
    let settings = await SiteSetting.findOne({ settingKey: "main-settings" });
    if (!settings) {
      settings = await SiteSetting.create({
        settingKey: "main-settings",
        siteTitle: "Mushraf Mohamed | Portfolio"
      });
    }

    const defaultPhase4Defaults = {
      blogSettings: { enabled: true, postsPerPage: 9, showReadingTime: true, showShareButtons: true, showNewsletter: true },
      testimonialSettings: { enabled: true, allowPublicSubmission: true, showRatings: true },
      certificateSettings: { enabled: true, expiryWarningEnabled: true, warningDays: 30 },
      resumeSettings: { downloadEnabled: true, trackDownloads: true, downloadButtonText: "Download Résumé" },
      seoSettings: { allowIndexing: true, defaultTitle: "Mushraf Mohamed | Portfolio", defaultDescription: "Full-Stack Web Developer & Software Engineer" },
      notificationSettings: { enabled: true, notifyAdminOnContact: true, sendContactAcknowledgement: true, notifyAdminOnTestimonial: true, sendTestimonialAcknowledgement: true },
      analyticsSettings: { enabled: true, trackPageViews: true, trackDownloads: true, trackExternalLinks: true, retentionDays: 365 }
    };

    settings.blogSettings = { ...defaultPhase4Defaults.blogSettings, ...(settings.blogSettings?.toObject() || {}) };
    settings.testimonialSettings = { ...defaultPhase4Defaults.testimonialSettings, ...(settings.testimonialSettings?.toObject() || {}) };
    settings.certificateSettings = { ...defaultPhase4Defaults.certificateSettings, ...(settings.certificateSettings?.toObject() || {}) };
    settings.resumeSettings = { ...defaultPhase4Defaults.resumeSettings, ...(settings.resumeSettings?.toObject() || {}) };
    settings.seoSettings = { ...defaultPhase4Defaults.seoSettings, ...(settings.seoSettings?.toObject() || {}) };
    settings.notificationSettings = { ...defaultPhase4Defaults.notificationSettings, ...(settings.notificationSettings?.toObject() || {}) };
    settings.analyticsSettings = { ...defaultPhase4Defaults.analyticsSettings, ...(settings.analyticsSettings?.toObject() || {}) };

    await settings.save();
    console.log("Site settings updated with Phase 4 defaults.");

    console.log("Phase 4 migration completed successfully.");
  } catch (error) {
    console.error("Phase 4 migration failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB Atlas connection closed.");
  }
};

migratePhase4();
