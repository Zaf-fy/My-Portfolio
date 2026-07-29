const express = require("express");
const router = express.Router();
const { login, logout, refreshToken, getMe, changePassword } = require("../../controllers/admin/authController");
const authenticateAdmin = require("../../middleware/authenticateAdmin");
const verifyCsrfToken = require("../../middleware/csrfMiddleware");

router.post("/login", login);
router.post("/refresh", refreshToken);
router.post("/logout", authenticateAdmin, logout);
router.get("/me", authenticateAdmin, getMe);
router.patch("/change-password", authenticateAdmin, verifyCsrfToken, changePassword);

module.exports = router;
