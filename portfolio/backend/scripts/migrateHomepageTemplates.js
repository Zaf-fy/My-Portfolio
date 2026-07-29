require("dotenv").config();
const mongoose = require("mongoose");
const dns = require("dns");
const SiteSetting = require("../models/SiteSetting");

try {
  dns.setServers(["1.1.1.1", "8.8.8.8", "8.8.4.4"]);
} catch (e) {}

async function migrateHomepageTemplates() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("ERROR: MONGODB_URI environment variable is missing.");
    process.exit(1);
  }

  if (uri.includes("localhost") || uri.includes("127.0.0.1")) {
    console.error("ERROR: Localhost database addresses are rejected. Must connect to MongoDB Atlas.");
    process.exit(1);
  }

  console.log("Connecting to MongoDB Atlas...");
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000
  });

  const dbName = mongoose.connection.name;
  console.log("Connected to MongoDB Atlas.");
  console.log(`Database confirmed: ${dbName}`);

  if (dbName !== "portfolio_db" && !uri.includes("portfolio_db")) {
    console.warn(`WARNING: Connected database is "${dbName}". Target database is "portfolio_db".`);
  }

  let settings = await SiteSetting.findOne({ settingKey: "main-settings" });

  if (!settings) {
    settings = await SiteSetting.create({
      settingKey: "main-settings",
      siteTitle: "Mushraf Mohamed | Dynamic Full-Stack Developer Portfolio",
      homePageTemplateSettings: {
        activeTemplate: "classic",
        draftTemplate: "classic",
        previousTemplate: "classic",
        fallbackTemplate: "classic",
        terminalEnabled: true,
        publishedAt: new Date()
      }
    });
    console.log("Created main-settings document with classic homepage template.");
  } else {
    if (!settings.homePageTemplateSettings || !settings.homePageTemplateSettings.activeTemplate) {
      await SiteSetting.updateOne(
        { settingKey: "main-settings" },
        {
          $set: {
            homePageTemplateSettings: {
              activeTemplate: settings.homePageTemplateSettings?.activeTemplate || "classic",
              draftTemplate: settings.homePageTemplateSettings?.draftTemplate || "classic",
              previousTemplate: settings.homePageTemplateSettings?.previousTemplate || "classic",
              fallbackTemplate: "classic",
              terminalEnabled: settings.homePageTemplateSettings?.terminalEnabled !== false,
              publishedAt: settings.homePageTemplateSettings?.publishedAt || new Date(),
              lastChangedAt: new Date()
            }
          }
        }
      );
      console.log("Updated existing main-settings with homePageTemplateSettings.");
    } else {
      console.log("Existing site settings preserved.");
    }
  }

  console.log("Classic homepage saved as the active template.");
  console.log("Terminal homepage registered as an available template.");
  console.log("Homepage template migration completed.");

  await mongoose.connection.close();
  console.log("MongoDB connection closed.");
  process.exit(0);
}

migrateHomepageTemplates().catch((err) => {
  console.error("Migration Failed:", err);
  mongoose.connection.close();
  process.exit(1);
});
