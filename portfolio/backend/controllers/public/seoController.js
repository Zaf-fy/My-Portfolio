const asyncHandler = require("../../utils/asyncHandler");
const SiteSetting = require("../../models/SiteSetting");
const { generateSitemapXml } = require("../../services/sitemapService");

// @desc    Get Dynamic XML Sitemap
// @route   GET /sitemap.xml
// @access  Public
const getSitemap = asyncHandler(async (req, res) => {
  const xml = await generateSitemapXml();
  res.header("Content-Type", "application/xml");
  return res.send(xml);
});

// @desc    Get Dynamic robots.txt
// @route   GET /robots.txt
// @access  Public
const getRobots = asyncHandler(async (req, res) => {
  const settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
  const baseUrl = settings?.seoSettings?.canonicalBaseUrl || process.env.FRONTEND_URL || "http://localhost:5173";
  const allowIndexing = settings?.seoSettings?.allowIndexing !== false;

  let content = "User-agent: *\n";
  if (allowIndexing) {
    content += "Allow: /\n";
    content += "Disallow: /admin\n";
    content += "Disallow: /preview\n";
    content += "Disallow: /api/admin\n";
    content += "Disallow: /api/preview\n";
  } else {
    content += "Disallow: /\n";
  }
  content += `\nSitemap: ${baseUrl}/sitemap.xml\n`;

  res.header("Content-Type", "text/plain");
  return res.send(content);
});

module.exports = {
  getSitemap,
  getRobots
};
