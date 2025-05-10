const express = require("express");
const router = express.Router();

// ROUTERS
const authRouter = require("./auth.route.js");
const propertyRouter = require("./property.route.js");
const bookingRouter = require("./booking.route.js");
const contactRouter = require("./contact.route.js");
const reviewRouter = require("./review.route.js");
const userRouter = require("./user.route.js")
const agreementRouter = require("./agreement.route.js");
const paymentRouter = require("./payment.route.js");

// ROUTES USES
router.use("/auth", authRouter);
router.use("/contact", contactRouter);
router.use("/properties", propertyRouter);
router.use("/bookings", bookingRouter);
router.use("/contacts", contactRouter);
router.use("/reviews", reviewRouter);
router.use("/users", userRouter);
router.use("/agreements", agreementRouter);
router.use("/payments", paymentRouter);

module.exports = router;