const express = require("express");
const router = express.Router();
const { getResumeInfo, downloadResume } = require("../../controllers/public/resumeController");

router.get("/", getResumeInfo);
router.get("/download", downloadResume);

module.exports = router;
