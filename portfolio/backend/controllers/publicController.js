const mongoose = require("mongoose");
const asyncHandler = require("../utils/asyncHandler");
const ApiResponse = require("../utils/apiResponse");

const Profile = require("../models/Profile");
const SiteSetting = require("../models/SiteSetting");
const Project = require("../models/Project");
const Skill = require("../models/Skill");
const Experience = require("../models/Experience");
const Education = require("../models/Education");
const Service = require("../models/Service");
const Certificate = require("../models/Certificate");
const Testimonial = require("../models/Testimonial");

const fallbackHome = {
  profile: {
    profileKey: "main-profile",
    name: "Mushraf Mohamed",
    title: "Full-Stack Web Developer",
    bio: "Full-Stack Web Application Developer crafting dynamic user experiences, Express APIs, and scalable MongoDB Atlas cloud databases.",
    location: "Sri Lanka",
    isPublished: true,
    socialLinks: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com"
    }
  },
  settings: {
    siteTitle: "Mushraf Mohamed | Dynamic Full-Stack Developer Portfolio"
  },
  featuredProjects: [],
  skills: [],
  experiences: [],
  services: [],
  certificates: [],
  testimonials: []
};

// @desc    Get aggregated data for home page
// @route   GET /api/public/home
// @access  Public
const getHomeData = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Home data retrieved (connecting mode)", fallbackHome);
  }

  try {
    const [
      profile,
      settings,
      featuredProjects,
      skills,
      experiences,
      services,
      certificates,
      testimonials
    ] = await Promise.all([
      Profile.findOne({ isPublished: true }).lean(),
      SiteSetting.findOne({ settingKey: "main-settings" }).lean(),
      Project.find({ status: "published", featured: true }).sort({ displayOrder: 1, createdAt: -1 }).limit(6).lean(),
      Skill.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
      Experience.find({ isActive: true }).sort({ displayOrder: 1, startDate: -1 }).limit(5).lean(),
      Service.find({ isActive: true }).sort({ displayOrder: 1 }).lean(),
      Certificate.find({ isActive: true }).sort({ displayOrder: 1 }).limit(6).lean(),
      Testimonial.find({ isApproved: true }).sort({ displayOrder: 1, createdAt: -1 }).limit(6).lean()
    ]);

    return ApiResponse.success(res, "Home data retrieved successfully", {
      profile: profile || fallbackHome.profile,
      settings: settings || fallbackHome.settings,
      featuredProjects: featuredProjects || [],
      skills: skills || [],
      experiences: experiences || [],
      services: services || [],
      certificates: certificates || [],
      testimonials: testimonials || []
    });
  } catch (err) {
    return ApiResponse.success(res, "Home data retrieved (fallback mode)", fallbackHome);
  }
});

// @desc    Get profile
// @route   GET /api/public/profile
// @access  Public
const getProfile = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Profile retrieved successfully", fallbackHome.profile);
  }

  try {
    const profile = await Profile.findOne({ isPublished: true }).lean();
    return ApiResponse.success(res, "Profile retrieved successfully", profile || fallbackHome.profile);
  } catch (err) {
    return ApiResponse.success(res, "Profile retrieved successfully", fallbackHome.profile);
  }
});

// @desc    Get active skills
// @route   GET /api/public/skills
// @access  Public
const getSkills = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Skills retrieved successfully", []);
  }

  try {
    const { category } = req.query;
    const filter = { isActive: true };
    if (category) filter.category = category;

    const skills = await Skill.find(filter).sort({ displayOrder: 1 }).lean();
    return ApiResponse.success(res, "Skills retrieved successfully", skills || []);
  } catch (err) {
    return ApiResponse.success(res, "Skills retrieved successfully", []);
  }
});

// @desc    Get active experiences
// @route   GET /api/public/experiences
// @access  Public
const getExperiences = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Experiences retrieved successfully", []);
  }

  try {
    const experiences = await Experience.find({ isActive: true }).sort({ displayOrder: 1, startDate: -1 }).lean();
    return ApiResponse.success(res, "Experiences retrieved successfully", experiences || []);
  } catch (err) {
    return ApiResponse.success(res, "Experiences retrieved successfully", []);
  }
});

// @desc    Get active education records
// @route   GET /api/public/education
// @access  Public
const getEducation = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Education records retrieved successfully", []);
  }

  try {
    const educationList = await Education.find({ isActive: true }).sort({ displayOrder: 1, startDate: -1 }).lean();
    return ApiResponse.success(res, "Education records retrieved successfully", educationList || []);
  } catch (err) {
    return ApiResponse.success(res, "Education records retrieved successfully", []);
  }
});

// @desc    Get active services
// @route   GET /api/public/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Services retrieved successfully", []);
  }

  try {
    const services = await Service.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
    return ApiResponse.success(res, "Services retrieved successfully", services || []);
  } catch (err) {
    return ApiResponse.success(res, "Services retrieved successfully", []);
  }
});

// @desc    Get active certificates
// @route   GET /api/public/certificates
// @access  Public
const getCertificates = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Certificates retrieved successfully", []);
  }

  try {
    const certificates = await Certificate.find({ isActive: true }).sort({ displayOrder: 1 }).lean();
    return ApiResponse.success(res, "Certificates retrieved successfully", certificates || []);
  } catch (err) {
    return ApiResponse.success(res, "Certificates retrieved successfully", []);
  }
});

// @desc    Get approved testimonials
// @route   GET /api/public/testimonials
// @access  Public
const getTestimonials = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Approved testimonials retrieved successfully", []);
  }

  try {
    const testimonials = await Testimonial.find({ isApproved: true }).sort({ displayOrder: 1, createdAt: -1 }).lean();
    return ApiResponse.success(res, "Approved testimonials retrieved successfully", testimonials || []);
  } catch (err) {
    return ApiResponse.success(res, "Approved testimonials retrieved successfully", []);
  }
});

// @desc    Get site settings
// @route   GET /api/public/settings
// @access  Public
const getSettings = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Site settings retrieved successfully", fallbackHome.settings);
  }

  try {
    const settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
    return ApiResponse.success(res, "Site settings retrieved successfully", settings || fallbackHome.settings);
  } catch (err) {
    return ApiResponse.success(res, "Site settings retrieved successfully", fallbackHome.settings);
  }
});

const getPublicHomepageTemplate = asyncHandler(async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return ApiResponse.success(res, "Homepage template retrieved successfully.", {
      activeTemplate: "classic",
      terminalEnabled: true
    });
  }

  try {
    const settings = await SiteSetting.findOne({ settingKey: "main-settings" }).lean();
    const tmplSettings = settings?.homePageTemplateSettings || {};
    return ApiResponse.success(res, "Homepage template retrieved successfully.", {
      activeTemplate: tmplSettings.activeTemplate || "classic",
      terminalEnabled: tmplSettings.terminalEnabled !== false
    });
  } catch (err) {
    return ApiResponse.success(res, "Homepage template retrieved successfully.", {
      activeTemplate: "classic",
      terminalEnabled: true
    });
  }
});

const getPublicAstralBackgrounds = asyncHandler(async (req, res) => {
  const { getPublicAstralBackgrounds: fetchPublicBg } = require("./admin/astralBackgroundController");
  return fetchPublicBg(req, res);
});

module.exports = {
  getHomeData,
  getProfile,
  getSkills,
  getExperiences,
  getEducation,
  getServices,
  getCertificates,
  getTestimonials,
  getSettings,
  getPublicHomepageTemplate,
  getPublicAstralBackgrounds
};
