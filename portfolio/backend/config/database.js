const mongoose = require("mongoose");
const dns = require("dns");

// Set Cloudflare & Google DNS to ensure SRV record resolution works reliably on Windows
try {
  dns.setServers(["1.1.1.1", "8.8.8.8", "8.8.4.4"]);
} catch (e) {
  // fallback if system restricts custom DNS servers
}

// Disable Mongoose command buffering so queries fail fast and allow fallbacks when DB is offline
mongoose.set("bufferCommands", false);

let isReconnecting = false;

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    console.error("FATAL ERROR: MONGODB_URI environment variable is missing.");
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoURI, {
      dbName: "portfolio_db",
      serverSelectionTimeoutMS: 5000,
    });

    const sanitizedHost = conn.connection.host || "MongoDB Atlas Cluster";
    const dbName = conn.connection.name || "portfolio_db";

    console.log("=========================================");
    console.log("MongoDB Atlas connected successfully.");
    console.log(`Cluster Host: ${sanitizedHost}`);
    console.log(`Database: ${dbName}`);
    console.log("=========================================");
    return true;
  } catch (error) {
    console.warn("=========================================");
    console.warn("[MONGODB ATLAS NOTICE] Could not connect to Atlas cluster immediately:");
    console.warn(`Error: ${error.message}`);
    console.warn("Notice: Make sure your current IP address is whitelisted (0.0.0.0/0) in MongoDB Atlas Network Access.");
    console.warn("The server will start in non-blocking mode and retry connecting in the background.");
    console.warn("=========================================");

    scheduleReconnect(mongoURI);
    return false;
  }
};

const scheduleReconnect = (mongoURI) => {
  if (isReconnecting) return;
  isReconnecting = true;

  const interval = setInterval(async () => {
    if (mongoose.connection.readyState === 1) {
      clearInterval(interval);
      isReconnecting = false;
      return;
    }
    try {
      console.log("[MONGODB RETRY] Attempting to reconnect to MongoDB Atlas...");
      await mongoose.connect(mongoURI, {
        dbName: "portfolio_db",
        serverSelectionTimeoutMS: 5000,
      });
      console.log("=========================================");
      console.log("[MONGODB RETRY SUCCESS] Connected to MongoDB Atlas!");
      console.log("=========================================");
      clearInterval(interval);
      isReconnecting = false;
    } catch (err) {
      console.warn(`[MONGODB RETRY FAILED] ${err.message}. Retrying in 10s...`);
    }
  }, 10000);
};

mongoose.connection.on("disconnected", () => {
  console.warn("MongoDB Atlas connection lost!");
  if (process.env.MONGODB_URI) scheduleReconnect(process.env.MONGODB_URI);
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB Atlas connection runtime error:", err.message);
});

// Graceful shutdown handlers
const gracefulShutdown = async (signal) => {
  console.log(`Received ${signal}. Closing MongoDB Atlas connection...`);
  try {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    console.log("MongoDB connection closed gracefully.");
    process.exit(0);
  } catch (err) {
    console.error("Error closing MongoDB connection:", err);
    process.exit(1);
  }
};

process.on("SIGINT", () => gracefulShutdown("SIGINT"));
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));

module.exports = connectDB;
