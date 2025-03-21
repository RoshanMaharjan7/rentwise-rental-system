const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/main.config');
const { TOKEN_EXPIRY_DAYS } = require('../constants/auth.constants');

const generateOTP = () => {
    return `${Math.floor(100000 + Math.random() * 900000)}`;
};

const generateToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: `${TOKEN_EXPIRY_DAYS}d`,
    });
};

module.exports = {
    generateOTP,
    generateToken,
};
