const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "resume") {
    if (file.mimetype === "application/pdf" || file.mimetype.includes("msword")) {
      return cb(null, true);
    }
    return cb(new Error("Invalid resume format. Only PDF files are allowed."), false);
  }

  // Image files
  if (file.mimetype.startsWith("image/")) {
    return cb(null, true);
  }

  cb(new Error("Invalid file type. Only images and PDF documents are allowed."), false);
};

const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter
});

module.exports = upload;
