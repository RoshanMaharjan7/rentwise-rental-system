const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/main.config");
const { StatusCodes } = require("http-status-codes");

// Authenticate User
const authenicate = async (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ success: false, message: "Access denied. No token provided" });
  }

  const token = authHeader.replace("Bearer ", "");
  if (!token) {
    return res
      .status(
        StatusCodes.UNAUTHORIZED
      )
      .json({ succuss: false, message: "Access denied. No token provided" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(
        StatusCodes.UNAUTHORIZED
    ).json({ success: false, message: "Invalid token." });
  }
};

// Export Authenticate
module.exports = authenicate;
