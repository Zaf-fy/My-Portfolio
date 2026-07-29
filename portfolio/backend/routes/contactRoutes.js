const express = require("express");
const router = express.Router();
const { submitContact } = require("../controllers/contactController");
const { contactValidationRules } = require("../validators/contactValidator");
const validate = require("../middleware/validationMiddleware");
const { contactLimiter } = require("../middleware/rateLimitMiddleware");

router.post("/", contactLimiter, contactValidationRules, validate, submitContact);

module.exports = router;
