const express = require("express");
const router = express.Router();
const { getPublicExperienceSettings } = require("../controllers/publicExperienceController");

router.get("/", getPublicExperienceSettings);

module.exports = router;
