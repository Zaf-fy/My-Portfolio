const cron = require("node-cron");
const Blog = require("../models/Blog");
const { logActivity } = require("../services/activityLogService");

const initScheduledPublishingJob = () => {
  // Run every 5 minutes
  cron.schedule("*/5 * * * *", async () => {
    try {
      const now = new Date();
      const scheduledBlogs = await Blog.find({
        status: "scheduled",
        scheduledAt: { $lte: now }
      });

      for (const blog of scheduledBlogs) {
        blog.status = "published";
        blog.publishedAt = now;
        await blog.save();

        console.log(`[SCHEDULED JOB] Auto-published scheduled blog: "${blog.title}" (${blog._id})`);

        await logActivity({
          admin: blog.author || blog.lastEditedBy,
          adminName: "System Cron Scheduler",
          action: "SCHEDULED_BLOG_PUBLISHED",
          module: "blogs",
          description: `Automatically published scheduled blog article "${blog.title}".`,
          entityType: "blog",
          entityId: blog._id,
          entityName: blog.title
        });
      }
    } catch (error) {
      console.error("[SCHEDULED JOB ERROR] Failed executing scheduled publishing job:", error.message);
    }
  });

  console.log("Scheduled publishing background job initialized (interval: 5m).");
};

module.exports = {
  initScheduledPublishingJob
};
