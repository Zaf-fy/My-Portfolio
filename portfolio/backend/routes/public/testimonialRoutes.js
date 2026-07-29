const express = require("express");
const router = express.Router();
const { getApprovedTestimonials, submitPublicTestimonial } = require("../../controllers/public/testimonialController");

router.get("/", getApprovedTestimonials);
router.post("/submit", submitPublicTestimonial);

module.exports = router;
