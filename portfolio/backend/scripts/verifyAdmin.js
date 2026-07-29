const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const bcrypt = require("bcrypt");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {}

dotenv.config({ path: path.join(__dirname, "../.env") });
const Admin = require("../models/Admin");

const verifyAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: "portfolio_db" });
    const superAdminEmail = (process.env.ADMIN_EMAIL || "admin@example.com").toLowerCase();
    const superAdminUsername = (process.env.ADMIN_USERNAME || "admin").toLowerCase();
    const plainPassword = process.env.ADMIN_PASSWORD || "admin12345#SecureKey2026";

    let adminDoc = await Admin.findOne({
      $or: [{ email: superAdminEmail }, { username: superAdminUsername }]
    });

    const hashedPassword = await bcrypt.hash(plainPassword, 12);

    if (!adminDoc) {
      adminDoc = await Admin.create({
        name: "Super Administrator",
        username: superAdminUsername,
        email: superAdminEmail,
        password: hashedPassword,
        role: "super_admin",
        isActive: true
      });
      console.log("Admin account created.");
    } else {
      adminDoc.password = hashedPassword;
      adminDoc.isActive = true;
      adminDoc.role = "super_admin";
      await adminDoc.save();
      console.log("Admin account updated & password synced.");
    }

    console.log("-----------------------------------------");
    console.log("Admin Email:   ", adminDoc.email);
    console.log("Admin Username:", adminDoc.username);
    console.log("Admin Password:", plainPassword);
    console.log("-----------------------------------------");
  } catch (err) {
    console.error("Error:", err.message);
  } finally {
    await mongoose.connection.close();
  }
};

verifyAdmin();
