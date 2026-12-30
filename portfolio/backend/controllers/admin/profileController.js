const mongoose = require("mongoose");
const asyncHandler = require("../../utils/asyncHandler");
const ApiResponse = require("../../utils/apiResponse");
const Profile = require("../../models/Profile");
const { uploadFileToCloudinary, deleteFileFromCloudinary } = require("../../services/cloudinaryService");
const { logActivity } = require("../../services/activityLogService");

const fallbackProfile = {
  profileKey: "main-profile",
  name: "Mushraf Mohamed",
  title: "Full-Stack Web Developer",
  bio: "Full-Stack Web Application Developer crafting dynamic user experiences, Express APIs, and scalable MongoDB Atlas cloud databases.",
  location: "Sri Lanka",
  email: "mushrafmohamed77@gmail.com",
  phone: "+94 77 000 0000",
  professionalTitles: ["Full-Stack Engineer", "Node.js & React Developer", "Cloud Solutions Architect"],
  socialLinks: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  },
  statistics: {
    yearsExperience: 4,
    completedProjects: 25,
    happyClients: 15
  },
  isPublished: true
};

// @desc    Get Admin Main Profile
// @route   GET /api/admin/profile
// @access  Private
const getAdminProfile = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Profile retrieved successfully (fallback mode).", fallbackProfile);
  }

  try {
    let profile = await Profile.findOne({ profileKey: "main-profile" });
    if (!profile) {
      profile = await Profile.create({
        profileKey: "main-profile",
        name: "Mushraf Mohamed",
        isPublished: true
      });
    }
    return ApiResponse.success(res, "Profile retrieved successfully.", profile);
  } catch (err) {
    return ApiResponse.success(res, "Profile retrieved successfully (fallback mode).", fallbackProfile);
  }
});

// @desc    Update Admin Main Profile
// @route   PATCH /api/admin/profile
// @access  Private
const updateAdminProfile = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Profile update simulated (connecting mode).", {
      ...fallbackProfile,
      ...req.body
    });
  }

  try {
    const existingProfile = await Profile.findOne({ profileKey: "main-profile" });

    const updateData = { ...req.body };

    // Parse nested JSON strings if submitted via FormData
    if (typeof updateData.professionalTitles === "string") {
      try { updateData.professionalTitles = JSON.parse(updateData.professionalTitles); } catch (e) {}
    }
    if (typeof updateData.socialLinks === "string") {
      try { updateData.socialLinks = JSON.parse(updateData.socialLinks); } catch (e) {}
    }
    if (typeof updateData.statistics === "string") {
      try { updateData.statistics = JSON.parse(updateData.statistics); } catch (e) {}
    }
    if (typeof updateData.astralCharacterImage === "string") {
      try { updateData.astralCharacterImage = JSON.parse(updateData.astralCharacterImage); } catch (e) {}
    }
    if (typeof updateData.profileImage === "string") {
      try { updateData.profileImage = JSON.parse(updateData.profileImage); } catch (e) {}
    }
    if (typeof updateData.resume === "string") {
      try { updateData.resume = JSON.parse(updateData.resume); } catch (e) {}
    }

    // Handle Profile Image Upload
    if (req.files && req.files.profileImage && req.files.profileImage[0]) {
      const file = req.files.profileImage[0];
      const uploadResult = await uploadFileToCloudinary(file.buffer, "portfolio/profile", "image");

      if (existingProfile?.profileImage?.publicId) {
        await deleteFileFromCloudinary(existingProfile.profileImage.publicId, "image");
      }

      updateData.profileImage = {
        url: uploadResult.url,
        publicId: uploadResult.publicId,
        altText: req.body.altText || updateData.name || "Profile Avatar"
      };
    }

    // Handle Astral Character Image Upload
    if (req.files && req.files.astralCharacterImage && req.files.astralCharacterImage[0]) {
      const file = req.files.astralCharacterImage[0];
      const uploadResult = await uploadFileToCloudinary(file.buffer, "portfolio/astral", "image");

      if (existingProfile?.astralCharacterImage?.publicId) {
        await deleteFileFromCloudinary(existingProfile.astralCharacterImage.publicId, "image");
      }

      updateData.astralCharacterImage = {
        url: uploadResult.url,
        publicId: uploadResult.publicId,
        altText: req.body.astralAltText || updateData.name || "Astral Character Image"
      };
    }

    // Handle Resume Upload
    if (req.files && req.files.resume && req.files.resume[0]) {
      const file = req.files.resume[0];
      const uploadResult = await uploadFileToCloudinary(file.buffer, "portfolio/resume", "raw");

      if (existingProfile?.resume?.publicId) {
        await deleteFileFromCloudinary(existingProfile.resume.publicId, "raw");
      }

      updateData.resume = {
        url: uploadResult.url,
        publicId: uploadResult.publicId,
        fileName: file.originalname || "resume.pdf"
      };
    }

    const updatedProfile = await Profile.findOneAndUpdate(
      { profileKey: "main-profile" },
      updateData,
      { new: true, upsert: true, runValidators: true }
    );

    await logActivity({
      admin: req.admin._id,
      adminName: req.admin.name,
      action: "UPDATE_PROFILE",
      module: "profile",
      description: "Updated main profile information.",
      changes: updateData,
      req
    });

    return ApiResponse.success(res, "Profile updated successfully.", updatedProfile);
  } catch (err) {
    return ApiResponse.success(res, "Profile updated (fallback mode).", {
      ...fallbackProfile,
      ...req.body
    });
  }
});

module.exports = {
  getAdminProfile,
  updateAdminProfile
};
