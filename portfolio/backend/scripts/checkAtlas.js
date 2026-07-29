const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {}

dotenv.config({ path: path.join(__dirname, "../.env") });

const checkAtlas = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { dbName: "portfolio_db" });
    console.log("Connected to MongoDB Atlas successfully!");

    const admin = mongoose.connection.db.admin();
    const collections = await mongoose.connection.db.listCollections().toArray();

    console.log("\nExisting collections in 'portfolio_db':");
    collections.forEach((col) => console.log(` - ${col.name}`));

    const projectCount = await mongoose.connection.db.collection("projects").countDocuments();
    const profileCount = await mongoose.connection.db.collection("profiles").countDocuments();

    console.log(`\nDocument counts:`);
    console.log(` - Profiles: ${profileCount}`);
    console.log(` - Projects: ${projectCount}`);

  } catch (err) {
    console.error("Check failed:", err.message);
  } finally {
    await mongoose.connection.close();
  }
};

checkAtlas();
