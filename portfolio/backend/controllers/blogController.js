const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");
const Blog = require("../models/Blog");

// @desc    Get Published Blogs (Public)
// @route   GET /api/blogs
// @access  Public
const getPublicBlogs = asyncHandler(async (req, res) => {
  const { category, tag, search, page = 1, limit = 12 } = req.query;

  const query = { status: "published" };

  if (category) query.category = category;
  if (tag) query.tags = tag;
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { excerpt: { $regex: search, $options: "i" } }
    ];
  }

  const skip = (Number(page) - 1) * Number(limit);

  const [blogs, total] = await Promise.all([
    Blog.find(query).sort({ publishedAt: -1, createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
    Blog.countDocuments(query)
  ]);

  return ApiResponse.success(res, "Public blogs retrieved successfully.", {
    blogs,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      pages: Math.ceil(total / Number(limit))
    }
  });
});

// @desc    Get Featured Published Blogs (Public)
// @route   GET /api/blogs/featured
// @access  Public
const getFeaturedBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({ status: "published", featured: true })
    .sort({ publishedAt: -1 })
    .limit(6)
    .lean();

  return ApiResponse.success(res, "Featured blogs retrieved successfully.", blogs);
});

// @desc    Get Published Blog by Slug (Public)
// @route   GET /api/blogs/:slug
// @access  Public
const getPublicBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug.toLowerCase(), status: "published" });

  if (!blog) {
    return ApiResponse.error(res, "Blog post not found.", [], 404);
  }

  blog.viewCount = (blog.viewCount || 0) + 1;
  await blog.save();

  const relatedBlogs = await Blog.find({
    _id: { $ne: blog._id },
    status: "published",
    category: blog.category
  })
    .sort({ publishedAt: -1 })
    .limit(3)
    .lean();

  return ApiResponse.success(res, "Blog post retrieved successfully.", {
    blog: blog.toObject(),
    relatedBlogs
  });
});

module.exports = {
  getPublicBlogs,
  getFeaturedBlogs,
  getPublicBlogBySlug
};
