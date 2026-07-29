const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Blog = require("../../models/Blog");
const slugify = require("../../utils/slugify");
const { uploadFileToCloudinary, deleteFileFromCloudinary } = require("../../services/cloudinaryService");
const { logActivity } = require("../../services/activityLogService");

const calculateReadingTime = (text) => {
  if (!text) return 1;
  const wordCount = text.replace(/<[^>]*>/g, "").split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
};

// @desc    Get All Blogs (Admin)
// @route   GET /api/admin/blogs
// @access  Private
const getAdminBlogs = asyncHandler(async (req, res) => {
  const { search, status, category, featured, page = 1, limit = 20 } = req.query;

  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Blogs retrieved (connecting mode).", {
      blogs: [],
      pagination: {
        total: 0,
        page: Number(page),
        limit: Number(limit),
        pages: 0
      }
    });
  }

  try {
    const query = {};
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { excerpt: { $regex: search, $options: "i" } }
      ];
    }

    if (status) query.status = status;
    if (category) query.category = category;
    if (featured === "true") query.featured = true;

    const skip = (Number(page) - 1) * Number(limit);

    const [blogs, total] = await Promise.all([
      Blog.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)).lean(),
      Blog.countDocuments(query)
    ]);

    return ApiResponse.success(res, "Blogs retrieved successfully.", {
      blogs,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (err) {
    return ApiResponse.success(res, "Blogs retrieved (fallback mode).", {
      blogs: [],
      pagination: { total: 0, page: Number(page), limit: Number(limit), pages: 0 }
    });
  }
});

const getAdminBlogById = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.error(res, "Database connecting. Try again shortly.", [], 503);
  }

  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return ApiResponse.error(res, "Blog post not found.", [], 404);
    return ApiResponse.success(res, "Blog retrieved successfully.", blog);
  } catch (err) {
    return ApiResponse.error(res, "Error retrieving blog details.", [], 500);
  }
});

const createBlog = asyncHandler(async (req, res) => {
  const { title, customSlug, excerpt, content, category, tags, status, featured } = req.body;

  if (!title || !excerpt || !content) {
    return ApiResponse.error(res, "Title, excerpt, and content are required.", [], 400);
  }

  let slug = slugify(customSlug || title);
  const existing = await Blog.findOne({ slug });
  if (existing) slug = `${slug}-${Date.now().toString().slice(-4)}`;

  const blogData = {
    title,
    slug,
    excerpt,
    content,
    category: category || "General",
    status: status || "draft",
    featured: featured === "true" || featured === true,
    author: req.admin._id,
    readingTime: calculateReadingTime(content),
    publishedAt: status === "published" ? new Date() : null
  };

  if (typeof tags === "string") {
    try { blogData.tags = JSON.parse(tags); } catch (e) {
      blogData.tags = tags.split(",").map((t) => t.trim());
    }
  } else if (Array.isArray(tags)) blogData.tags = tags;

  if (req.file) {
    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/blogs", "image");
    blogData.coverImage = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: title
    };
  }

  const blog = await Blog.create(blogData);

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "CREATE_BLOG",
    module: "blogs",
    entityType: "Blog",
    entityId: blog._id,
    entityName: blog.title,
    req
  });

  return ApiResponse.success(res, "Blog post created successfully.", blog, 201);
});

const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return ApiResponse.error(res, "Blog post not found.", [], 404);

  const updateData = { ...req.body };

  if (updateData.title && updateData.title !== blog.title && !updateData.customSlug) {
    let slug = slugify(updateData.title);
    const existing = await Blog.findOne({ slug, _id: { $ne: blog._id } });
    if (existing) slug = `${slug}-${Date.now().toString().slice(-4)}`;
    updateData.slug = slug;
  } else if (updateData.customSlug) {
    updateData.slug = slugify(updateData.customSlug);
  }

  if (updateData.content) {
    updateData.readingTime = calculateReadingTime(updateData.content);
  }

  if (updateData.status === "published" && blog.status !== "published") {
    updateData.publishedAt = new Date();
  }

  if (typeof updateData.tags === "string") {
    try { updateData.tags = JSON.parse(updateData.tags); } catch (e) {
      updateData.tags = updateData.tags.split(",").map((t) => t.trim());
    }
  }

  if (req.file) {
    const uploadResult = await uploadFileToCloudinary(req.file.buffer, "portfolio/blogs", "image");
    if (blog.coverImage?.publicId) {
      await deleteFileFromCloudinary(blog.coverImage.publicId, "image");
    }
    updateData.coverImage = {
      url: uploadResult.url,
      publicId: uploadResult.publicId,
      altText: updateData.title || blog.title
    };
  }

  const updatedBlog = await Blog.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "UPDATE_BLOG",
    module: "blogs",
    entityType: "Blog",
    entityId: updatedBlog._id,
    entityName: updatedBlog.title,
    req
  });

  return ApiResponse.success(res, "Blog post updated successfully.", updatedBlog);
});

const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return ApiResponse.error(res, "Blog post not found.", [], 404);

  if (blog.coverImage?.publicId) {
    await deleteFileFromCloudinary(blog.coverImage.publicId, "image");
  }

  await blog.deleteOne();

  await logActivity({
    admin: req.admin._id,
    adminName: req.admin.name,
    action: "DELETE_BLOG",
    module: "blogs",
    entityType: "Blog",
    entityId: blog._id,
    entityName: blog.title,
    req
  });

  return ApiResponse.success(res, `Blog '${blog.title}' deleted successfully.`);
});

const updateBlogStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!["draft", "published", "archived"].includes(status)) {
    return ApiResponse.error(res, "Invalid status value.", [], 400);
  }

  const update = { status };
  if (status === "published") update.publishedAt = new Date();

  const blog = await Blog.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!blog) return ApiResponse.error(res, "Blog post not found.", [], 404);

  return ApiResponse.success(res, `Blog status updated to ${status}.`, blog);
});

module.exports = {
  getAdminBlogs,
  getAdminBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  updateBlogStatus
};
