const express = require('express');
const router = express.Router();

const {
    register,
    verifyOTP,
    resendOTP,
    login,
} = require('../controllers/auth.controller.js');

router.post('/register', register);
router.post('/verifyOTP', verifyOTP);
router.post('/resendOTP', resendOTP);
router.post('/login', login);

module.exports = router;