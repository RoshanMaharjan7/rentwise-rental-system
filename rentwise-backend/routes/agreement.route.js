const express = require('express');
const router = express.Router();

const authenicate = require('../middlewares/auth.middleware');

const {
    createAgreement,
    getAllAgreements,
    getAgreementById,
    updateAgreementStatus,
} = require('../controllers/agreement.controller');

router.post('/', authenicate, createAgreement);
router.get('/:id', authenicate, getAgreementById);
router.get('/', authenicate, getAllAgreements);
router.patch('/:id', authenicate, updateAgreementStatus);

module.exports = router;