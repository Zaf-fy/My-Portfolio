const { body } = require("express-validator");

const contactValidationRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required.")
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters."),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Please enter a valid email address.")
    .normalizeEmail(),
  body("phone")
    .optional({ checkFalsy: true })
    .trim(),
  body("subject")
    .trim()
    .notEmpty()
    .withMessage("Subject is required.")
    .isLength({ max: 200 })
    .withMessage("Subject cannot exceed 200 characters."),
  body("projectType")
    .optional({ checkFalsy: true })
    .isIn([
      "Full Stack Application",
      "Frontend Development",
      "Backend Development",
      "Admin Dashboard",
      "Database Integration",
      "Existing System Enhancement",
      "Other"
    ])
    .withMessage("Invalid project type selected."),
  body("budgetRange")
    .optional({ checkFalsy: true })
    .trim(),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required.")
    .isLength({ min: 10, max: 3000 })
    .withMessage("Message must be between 10 and 3000 characters.")
];

module.exports = {
  contactValidationRules
};
