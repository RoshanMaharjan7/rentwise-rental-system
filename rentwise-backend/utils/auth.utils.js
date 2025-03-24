const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/main.config');
const { TOKEN_EXPIRY_DAYS } = require('../constants/auth.constants');

// Generate OTP
const generateOTP = () => {
    return `${Math.floor(100000 + Math.random() * 900000)}`;
};

// Generate Token
const generateToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: `${TOKEN_EXPIRY_DAYS}d`,
    });
};

// Export Auth Utils
module.exports = {
    generateOTP,
    generateToken,
};
