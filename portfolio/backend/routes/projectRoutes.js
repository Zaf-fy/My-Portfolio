const express = require("express");
const router = express.Router();
const {
  getProjects,
  getFeaturedProjects,
  getProjectBySlug
} = require("../controllers/projectController");

router.get("/", getProjects);
router.get("/featured", getFeaturedProjects);
router.get("/:slug", getProjectBySlug);

module.exports = router;
