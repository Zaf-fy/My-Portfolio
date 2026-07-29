const express = require("express");
const router = express.Router();
const { getPublicBlogs, getFeaturedBlogs, getPublicBlogBySlug } = require("../controllers/blogController");

router.get("/", getPublicBlogs);
router.get("/featured", getFeaturedBlogs);
router.get("/:slug", getPublicBlogBySlug);

module.exports = router;
