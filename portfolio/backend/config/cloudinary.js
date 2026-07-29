// Cloudinary helper configuration (prepared for Phase 1 & Phase 2 asset uploads)
const cloudinaryConfig = {
  cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
  apiKey: process.env.CLOUDINARY_API_KEY || "",
  apiSecret: process.env.CLOUDINARY_API_SECRET || ""
};

const formatImageUrl = (url, fallback = "/assets/placeholder.webp") => {
  if (!url) return fallback;
  return url;
};

module.exports = {
  cloudinaryConfig,
  formatImageUrl
};
