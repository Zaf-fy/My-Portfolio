const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const path = require("path");

// Load environment variables
dotenv.config();

const connectDB = require("./config/database");
const errorHandler = require("./middleware/errorMiddleware");
const notFound = require("./middleware/notFoundMiddleware");
const { globalLimiter } = require("./middleware/rateLimitMiddleware");
const { initScheduledPublishingJob } = require("./jobs/scheduledPublishingJob");

// Import Public Routes
const publicRoutes = require("./routes/publicRoutes");
const projectRoutes = require("./routes/projectRoutes");
const blogRoutes = require("./routes/blogRoutes");
const contactRoutes = require("./routes/contactRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const publicExperienceRoutes = require("./routes/publicExperienceRoutes");
const previewRoutes = require("./routes/previewRoutes");
const seoPublicRoutes = require("./routes/public/seoRoutes");
const publicResumeRoutes = require("./routes/public/resumeRoutes");
const publicTestimonialRoutes = require("./routes/public/testimonialRoutes");
const githubRoutes = require("./routes/githubRoutes");

// Import Admin Routes
const adminAuthRoutes = require("./routes/admin/authRoutes");
const adminDashboardRoutes = require("./routes/admin/dashboardRoutes");
const adminProfileRoutes = require("./routes/admin/profileRoutes");
const adminProjectRoutes = require("./routes/admin/projectRoutes");
const adminSkillRoutes = require("./routes/admin/skillRoutes");
const adminExperienceRoutes = require("./routes/admin/experienceRoutes");
const adminEducationRoutes = require("./routes/admin/educationRoutes");
const adminServiceRoutes = require("./routes/admin/serviceRoutes");
const adminCertificateRoutes = require("./routes/admin/certificateRoutes");
const adminBlogRoutes = require("./routes/admin/blogRoutes");
const adminTestimonialRoutes = require("./routes/admin/testimonialRoutes");
const adminContactRoutes = require("./routes/admin/contactRoutes");
const adminSettingsRoutes = require("./routes/admin/settingsRoutes");
const adminAnalyticsRoutes = require("./routes/admin/analyticsRoutes");
const adminActivityLogRoutes = require("./routes/admin/activityLogRoutes");
const adminTeamRoutes = require("./routes/admin/adminRoutes");
const experienceSettingsRoutes = require("./routes/admin/experienceSettingsRoutes");
const adminPreviewRoutes = require("./routes/admin/previewRoutes");
const resumeAnalyticsRoutes = require("./routes/admin/resumeAnalyticsRoutes");
const adminHomepageTemplateRoutes = require("./routes/admin/homepageTemplateRoutes");

const app = express();

// Helmet configuration supporting iframe embedding for live admin preview
app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    frameguard: false
  })
);

// Cookie parser for JWT & CSRF cookies
app.use(cookieParser());

// CORS configuration
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  process.env.PRODUCTION_FRONTEND_URL,
  "http://localhost:3000",
  "http://localhost:5173",
  "http://localhost:5174"
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin) || process.env.NODE_ENV === "development") {
        return callback(null, true);
      }
      return callback(new Error("CORS policy violation: Access from this origin is prohibited."));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Session-ID", "X-CSRF-Token", "X-XSRF-Token"]
  })
);

// Body parser with size limits
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true, limit: "2mb" }));

// Request logging in development mode
if (process.env.NODE_ENV === "development") {
  app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
  });
}

// SEO root endpoints
app.use("/", seoPublicRoutes);

// Global API rate limiting
app.use("/api", globalLimiter);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
    database: "MongoDB Atlas (portfolio_db)",
    phase: "Phase 4 - Professional Portfolio Features Enabled"
  });
});

// Public API Routes
app.use("/api/public", publicRoutes);
app.use("/api/public/experience-settings", publicExperienceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/preview", previewRoutes);
app.use("/api/resume", publicResumeRoutes);
app.use("/api/testimonials", publicTestimonialRoutes);
app.use("/api/github", githubRoutes);

// Protected Admin CMS API Routes
app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/profile", adminProfileRoutes);
app.use("/api/admin/projects", adminProjectRoutes);
app.use("/api/admin/skills", adminSkillRoutes);
app.use("/api/admin/experiences", adminExperienceRoutes);
app.use("/api/admin/education", adminEducationRoutes);
app.use("/api/admin/services", adminServiceRoutes);
app.use("/api/admin/certificates", adminCertificateRoutes);
app.use("/api/admin/blogs", adminBlogRoutes);
app.use("/api/admin/testimonials", adminTestimonialRoutes);
app.use("/api/admin/contacts", adminContactRoutes);
app.use("/api/admin/settings/experience", experienceSettingsRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/admin/homepage-template", adminHomepageTemplateRoutes);
app.use("/api/admin/analytics", adminAnalyticsRoutes);
app.use("/api/admin/analytics/resume", resumeAnalyticsRoutes);
app.use("/api/admin/activity-logs", adminActivityLogRoutes);
app.use("/api/admin/admins", adminTeamRoutes);
app.use("/api/admin/preview", adminPreviewRoutes);

// Error & 404 Middlewares
app.use(notFound);
app.use(errorHandler);

const PORT = parseInt(process.env.PORT || "5000", 10);

const startServer = async () => {
  await connectDB();

  // Initialize Background Jobs
  initScheduledPublishingJob();

  const listenOnPort = (portToTry) => {
    const server = app.listen(portToTry, () => {
      console.log(`=========================================`);
      console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${portToTry}.`);
      console.log(`API Base URL: http://localhost:${portToTry}/api`);
      console.log(`=========================================`);
    });

    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.warn(`[PORT WARNING] Port ${portToTry} is already in use.`);
        if (portToTry < PORT + 5) {
          console.warn(`[PORT AUTO-RETRY] Trying fallback port ${portToTry + 1}...`);
          setTimeout(() => listenOnPort(portToTry + 1), 300);
        } else {
          console.error(`[PORT ERROR] Could not bind to any port between ${PORT} and ${PORT + 5}.`);
        }
      } else {
        console.error("Server error:", err);
      }
    });
  };

  listenOnPort(PORT);

  process.on("unhandledRejection", (err) => {
    console.error("UNHANDLED REJECTION! Shutting down gracefully...", err);
  });

  process.on("uncaughtException", (err) => {
    console.error("UNCAUGHT EXCEPTION! Handled gracefully...", err);
  });
};

startServer();
