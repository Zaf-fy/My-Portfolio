const express = require("express");
const router = express.Router();
const {
  getHomeData,
  getProfile,
  getSkills,
  getExperiences,
  getEducation,
  getServices,
  getCertificates,
  getTestimonials,
  getSettings,
  getPublicHomepageTemplate
} = require("../controllers/publicController");

router.get("/home", getHomeData);
router.get("/homepage-template", getPublicHomepageTemplate);
router.get("/profile", getProfile);
router.get("/skills", getSkills);
router.get("/experiences", getExperiences);
router.get("/education", getEducation);
router.get("/services", getServices);
router.get("/certificates", getCertificates);
router.get("/testimonials", getTestimonials);
router.get("/settings", getSettings);

module.exports = router;
