const express = require('express');
const router = express.Router();

const authenicate = require('../middlewares/auth.middleware');

const {
    createBooking,
    getMyBookings,
    getMyAppointments,
    updateBookingStatus,
    deleteBooking
} = require('../controllers/booking.controller');

router.post('/', authenicate, createBooking);
router.get('/my-bookings', authenicate, getMyBookings);
router.get('/my-appointments', authenicate, getMyAppointments);
router.patch('/status/:id', authenicate, updateBookingStatus);
router.delete('/:id', authenicate, deleteBooking);

module.exports = router;