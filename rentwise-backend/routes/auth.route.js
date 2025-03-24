const express = require('express');
const router = express.Router();

// Auth Routes
const {
    register,
    verifyOTP,
    resendOTP,
    login,
    forgotPassword,
    resetPassword,
} = require('../controllers/auth.controller.js');

// Register User
router.post('/register', register);

// Verify OTP
router.post('/verifyOTP', verifyOTP);

// Resend OTP
router.post('/resendOTP', resendOTP);

// Login User
router.post('/login', login);

// Forgot Password
router.post('/forgotPassword', forgotPassword);

// Reset Password
router.post('/resetPassword', resetPassword);

// Export Auth Routes
module.exports = router;