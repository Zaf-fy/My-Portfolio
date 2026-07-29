const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const bcrypt = require("bcrypt");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {}

// Load backend .env
dotenv.config({ path: path.join(__dirname, "../.env") });

// Require all 14 Mongoose models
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

const requiredCollections = [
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
  "activityLogs"
];

const initializePhase2Cloud = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.error("MongoDB Atlas connection string is missing.");
    process.exit(1);
  }

  if (mongoURI.includes("localhost") || mongoURI.includes("127.0.0.1")) {
    console.error("FATAL: Local MongoDB URI detected. Phase 2 initialization must connect to MongoDB Atlas cloud database portfolio_db only.");
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoURI, { dbName: "portfolio_db" });
    const db = mongoose.connection.db;

    console.log("Connected to MongoDB Atlas.");
    console.log(`Database: ${db.databaseName}\n`);

    if (db.databaseName !== "portfolio_db") {
      console.error(`Error: Connected database is '${db.databaseName}'. Expected 'portfolio_db'.`);
      process.exit(1);
    }

    const existingCollectionsObj = await db.listCollections().toArray();
    const existingNames = existingCollectionsObj.map((c) => c.name);

    for (const colName of requiredCollections) {
      if (existingNames.includes(colName)) {
        console.log(`Collection already exists: ${colName}`);
      } else {
        await db.createCollection(colName);
        console.log(`Created collection: ${colName}`);
      }
    }

    console.log("");
    // Synchronize Mongoose model indexes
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
      ActivityLog.syncIndexes()
    ]);
    console.log("Indexes synchronised successfully.");

    // Create Initial Super Administrator
    const superAdminEmail = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
    const superAdminUsername = (process.env.ADMIN_USERNAME || "admin").toLowerCase();
    const superAdminName = process.env.ADMIN_NAME || "Portfolio Administrator";
    const plainPassword = process.env.ADMIN_PASSWORD || "Admin@123456#SecureKey2026";

    const existingAdmin = await Admin.findOne({
      $or: [{ email: superAdminEmail }, { username: superAdminUsername }]
    });

    if (existingAdmin) {
      console.log("Super administrator account already exists. Skipping super admin creation.");
    } else {
      const hashedPassword = await bcrypt.hash(plainPassword, 12);
      await Admin.create({
        name: superAdminName,
        username: superAdminUsername,
        email: superAdminEmail,
        password: hashedPassword,
        role: "super_admin",
        isActive: true
      });
      console.log("Super administrator created successfully.");
    }

    console.log("Phase 2 cloud database initialisation completed.");
  } catch (error) {
    console.error("Phase 2 initialization failed:", error.message);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log("MongoDB Atlas connection closed.");
  }
};

initializePhase2Cloud();
