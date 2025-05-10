const express = require('express');
const router = express.Router();

const authenicate = require('../middlewares/auth.middleware');

const {
    getLandlordPayments,
    getTentantPayments,
    updatePaymentStatus,
    getPaymentById
} = require('../controllers/payment.controller');

router.get('/tenant/:tenantId', authenicate, getTentantPayments);
router.get('/landlord/:landlordId', authenicate, getLandlordPayments);
router.patch('/:paymentId', authenicate, updatePaymentStatus);
router.get('/:paymentId', authenicate, getPaymentById);

module.exports = router;