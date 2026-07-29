const cloudinary = require("cloudinary").v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const isPlaceholderKey = () => {
  const name = (process.env.CLOUDINARY_CLOUD_NAME || "").trim();
  const key = (process.env.CLOUDINARY_API_KEY || "").trim();
  const secret = (process.env.CLOUDINARY_API_SECRET || "").trim();

  if (!name || !key || !secret) return true;
  if (name === "demo_cloud" || secret === "demo_secret") return true;
  if (key === "123456789" || key.includes("12345") || key.includes("your_") || name.includes("your_")) return true;
  // Cloudinary API keys are 15 numeric digits (e.g. 123456789012345)
  if (!/^\d{15}$/.test(key)) return true;

  return false;
};

const detectMimeType = (buffer, resourceType = "auto") => {
  if (!buffer || !Buffer.isBuffer(buffer) || buffer.length === 0) {
    return resourceType === "raw" ? "application/pdf" : "image/png";
  }
  if (buffer.length >= 4 && buffer[0] === 0x25 && buffer[1] === 0x50 && buffer[2] === 0x44 && buffer[3] === 0x46) {
    return "application/pdf";
  }
  if (buffer.length >= 8 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
    return "image/png";
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  if (buffer.length >= 4 && buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) {
    return "image/gif";
  }
  if (buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    return "image/webp";
  }
  return resourceType === "raw" ? "application/pdf" : "image/jpeg";
};

const uploadFileToCloudinary = async (fileBuffer, folder = "portfolio/uploads", resourceType = "auto") => {
  const getFallback = () => {
    const mime = detectMimeType(fileBuffer, resourceType);
    const base64Data = fileBuffer ? fileBuffer.toString("base64") : "";
    return {
      url: `data:${mime};base64,${base64Data}`,
      publicId: `local_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`
    };
  };

  if (isPlaceholderKey()) {
    console.warn("[CLOUDINARY FALLBACK] Placeholder or invalid Cloudinary credentials detected. Returning base64 Data URI.");
    return getFallback();
  }

  return new Promise((resolve) => {
    let resolved = false;

    const safeResolve = (result) => {
      if (!resolved) {
        resolved = true;
        resolve(result);
      }
    };

    try {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: resourceType
        },
        (error, result) => {
          if (error) {
            console.warn(`[CLOUDINARY WARNING] API call failed: "${error.message}". Using fallback base64 Data URI.`);
            return safeResolve(getFallback());
          }
          if (result && result.secure_url) {
            return safeResolve({
              url: result.secure_url,
              publicId: result.public_id
            });
          }
          return safeResolve(getFallback());
        }
      );

      uploadStream.on("error", (err) => {
        console.warn(`[CLOUDINARY STREAM ERROR] "${err.message}". Using fallback base64 Data URI.`);
        safeResolve(getFallback());
      });

      uploadStream.end(fileBuffer);
    } catch (err) {
      console.warn(`[CLOUDINARY EXCEPTION] "${err.message}". Using fallback base64 Data URI.`);
      safeResolve(getFallback());
    }
  });
};

const deleteFileFromCloudinary = async (publicId, resourceType = "image") => {
  if (!publicId || publicId.startsWith("local_") || publicId.startsWith("data:") || isPlaceholderKey()) {
    return true;
  }
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
    return true;
  } catch (error) {
    console.warn("Cloudinary deletion error:", error.message);
    return true;
  }
};

module.exports = {
  uploadFileToCloudinary,
  deleteFileFromCloudinary
};
