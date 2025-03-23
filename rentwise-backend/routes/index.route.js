const express = require("express");
const router = express.Router();

// ROUTERS
const propertyRouter = require("./property.route.js");
const authRouter = require("./auth.route.js");

// ROUTES USES
router.use("/auth", authRouter);

router.use("/properties", propertyRouter);
module.exports = router;
