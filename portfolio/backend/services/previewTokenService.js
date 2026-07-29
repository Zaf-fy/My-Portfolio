const jwt = require("jsonwebtoken");

const generatePreviewToken = ({ type, identifier, adminId }) => {
  const secret = process.env.PREVIEW_TOKEN_SECRET || "default_preview_secret_key_2026";
  const expiresIn = process.env.PREVIEW_TOKEN_EXPIRES_IN || "10m";

  return jwt.sign(
    {
      type,
      identifier,
      adminId,
      purpose: "draft_preview"
    },
    secret,
    { expiresIn }
  );
};

const verifyPreviewToken = (token) => {
  const secret = process.env.PREVIEW_TOKEN_SECRET || "default_preview_secret_key_2026";
  return jwt.verify(token, secret);
};

module.exports = {
  generatePreviewToken,
  verifyPreviewToken
};
