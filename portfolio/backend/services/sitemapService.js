const { SitemapStream, streamToPromise } = require("sitemap");
const Project = require("../models/Project");
const Blog = require("../models/Blog");
const Certificate = require("../models/Certificate");
const SiteSetting = require("../models/SiteSetting");

const generateSitemapXml = async () => {
  const settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
  const baseUrl = settings?.seoSettings?.canonicalBaseUrl || process.env.FRONTEND_URL || "http://localhost:5173";

  const smStream = new SitemapStream({ hostname: baseUrl });

  // Static Public Routes
  smStream.write({ url: "/", changefreq: "daily", priority: 1.0 });
  smStream.write({ url: "/about", changefreq: "monthly", priority: 0.8 });
  smStream.write({ url: "/skills", changefreq: "monthly", priority: 0.8 });
  smStream.write({ url: "/projects", changefreq: "weekly", priority: 0.9 });
  smStream.write({ url: "/experience", changefreq: "monthly", priority: 0.7 });
  smStream.write({ url: "/services", changefreq: "monthly", priority: 0.7 });
  smStream.write({ url: "/certificates", changefreq: "monthly", priority: 0.7 });
  smStream.write({ url: "/blog", changefreq: "daily", priority: 0.9 });
  smStream.write({ url: "/contact", changefreq: "monthly", priority: 0.8 });
  smStream.write({ url: "/privacy", changefreq: "yearly", priority: 0.3 });

  // Dynamic Published Projects
  const projects = await Project.find({ status: "published" }).select("slug updatedAt").lean();
  projects.forEach((p) => {
    smStream.write({
      url: `/projects/${p.slug}`,
      changefreq: "weekly",
      priority: 0.8,
      lastmod: p.updatedAt
    });
  });

  // Dynamic Published Blogs
  const blogs = await Blog.find({ status: "published" }).select("slug updatedAt publishedAt").lean();
  blogs.forEach((b) => {
    smStream.write({
      url: `/blog/${b.slug}`,
      changefreq: "weekly",
      priority: 0.8,
      lastmod: b.updatedAt || b.publishedAt
    });
  });

  // Dynamic Active Certificates
  const certificates = await Certificate.find({ isActive: true }).select("slug updatedAt").lean();
  certificates.forEach((c) => {
    smStream.write({
      url: `/certificates/${c.slug}`,
      changefreq: "monthly",
      priority: 0.6,
      lastmod: c.updatedAt
    });
  });

  smStream.end();
  const xmlBuffer = await streamToPromise(smStream);
  return xmlBuffer.toString();
};

module.exports = {
  generateSitemapXml
};
