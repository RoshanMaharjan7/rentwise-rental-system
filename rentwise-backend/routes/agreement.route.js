const express = require('express');
const router = express.Router();

const authenicate = require('../middlewares/auth.middleware');

const {
    createAgreement,
    getAgreementById
} = require('../controllers/agreement.controller');

router.post('/', authenicate, createAgreement);
router.get('/:id', authenicate, getAgreementById);

module.exports = router;