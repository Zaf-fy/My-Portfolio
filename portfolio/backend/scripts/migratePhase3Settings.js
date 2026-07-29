const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {}

dotenv.config({ path: path.join(__dirname, "../.env") });

const SiteSetting = require("../models/SiteSetting");

const defaultExperienceSettings = {
  animationIntensity: "medium",
  enableSmoothScroll: true,
  enablePageTransitions: true,
  enableThreeHero: true,
  enableParticles: true,
  enableCustomCursor: true,
  enableCursorSpotlight: true,
  enableMagneticButtons: true,
  enableCardTilt: true,
  enableImageParallax: true,
  enableAnimatedStatistics: true,
  enableScrollProgress: true,
  threeHeroStyle: "developer_workspace",
  particleDensity: "medium",
  cursorStyle: "combined"
};

const migratePhase3Settings = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.error("MongoDB Atlas connection string is missing.");
    process.exit(1);
  }

  if (mongoURI.includes("localhost") || mongoURI.includes("127.0.0.1")) {
    console.error("FATAL: Local MongoDB URI detected. Migration must connect to MongoDB Atlas cloud database portfolio_db only.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: "portfolio_db" });
    const db = mongoose.connection.db;

    console.log("Connected to MongoDB Atlas.");
    console.log(`Database: ${db.databaseName}\n`);

    let settings = await SiteSetting.findOne({ settingKey: "main-settings" });

    if (!settings) {
      settings = await SiteSetting.create({
        settingKey: "main-settings",
        siteTitle: "Mushraf Mohamed | Portfolio",
        experienceSettings: defaultExperienceSettings
      });
      console.log("Created main site settings with Phase 3 defaults.");
    } else {
      const mergedExperience = {
        ...defaultExperienceSettings,
        ...(settings.experienceSettings || {})
      };

      settings.experienceSettings = mergedExperience;
      await settings.save();
      console.log("Updated main site settings with Phase 3 defaults safely.");
    }

    console.log("Phase 3 settings migration completed successfully.");
  } catch (error) {
    console.error("Phase 3 migration failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB Atlas connection closed.");
  }
};

migratePhase3Settings();
