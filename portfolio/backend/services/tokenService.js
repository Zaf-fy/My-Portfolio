const jwt = require("jsonwebtoken");

const generateAccessAndRefreshTokens = (adminId, role) => {
  const accessSecret = process.env.JWT_ACCESS_SECRET || "default_access_secret_key";
  const refreshSecret = process.env.JWT_REFRESH_SECRET || "default_refresh_secret_key";

  const accessToken = jwt.sign({ id: adminId, role }, accessSecret, {
    expiresIn: process.env.JWT_ACCESS_EXPIRES_IN || "15m"
  });

  const refreshToken = jwt.sign({ id: adminId, role }, refreshSecret, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || "7d"
  });

  return { accessToken, refreshToken };
};

const verifyAccessToken = (token) => {
  const accessSecret = process.env.JWT_ACCESS_SECRET || "default_access_secret_key";
  return jwt.verify(token, accessSecret);
};

const verifyRefreshToken = (token) => {
  const refreshSecret = process.env.JWT_REFRESH_SECRET || "default_refresh_secret_key";
  return jwt.verify(token, refreshSecret);
};

module.exports = {
  generateAccessAndRefreshTokens,
  verifyAccessToken,
  verifyRefreshToken
};
