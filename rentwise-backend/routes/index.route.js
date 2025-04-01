const express = require("express");
const router = express.Router();

// ROUTERS
const propertyRouter = require("./property.route.js");
const authRouter = require("./auth.route.js");
const bookingRouter = require("./booking.route.js");
const contactRouter = require("./contact.route.js");
const contactRouter = require("./review.route.js");

// ROUTES USES
router.use("/auth", authRouter);
router.use("/contact", contactRouter);
router.use("/properties", propertyRouter);
router.use("/bookings", bookingRouter);
router.use("/bookings", reviewRouter);

module.exports = router;
