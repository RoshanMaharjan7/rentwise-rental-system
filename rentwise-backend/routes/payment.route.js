const express = require('express');
const router = express.Router();

// Middleware to authenticate users
const authenicate = require('../middlewares/auth.middleware');

// Import payment controller functions
const {
    getLandlordPayments,
    getTentantPayments,
    updatePaymentStatus,
    getPaymentById
} = require('../controllers/payment.controller');

// Route to get all payments made by a specific tenant
router.get('/tenant/:tenantId', authenicate, getTentantPayments);

// Route to get all payments made to a specific landlord
router.get('/landlord/:landlordId', authenicate, getLandlordPayments);

// Route to update the status of a specific payment
router.patch('/:paymentId', authenicate, updatePaymentStatus);

// Route to get a specific payment by its ID
router.get('/:paymentId', authenicate, getPaymentById);

// Export the router
module.exports = router;
