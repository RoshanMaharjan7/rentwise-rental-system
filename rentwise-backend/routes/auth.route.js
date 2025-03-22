const express = require('express');
const router = express.Router();

const {
    register,
    verifyOTP,
    resendOTP,
    login,
    forgotPassword,
    resetPassword,
} = require('../controllers/auth.controller.js');

router.post('/register', register);
router.post('/verifyOTP', verifyOTP);
router.post('/resendOTP', resendOTP);
router.post('/login', login);
router.post('/forgotPassword', forgotPassword);
router.post('/resetPassword', resetPassword);


module.exports = router;