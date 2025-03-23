const express = require("express");
const router = express.Router();

// ROUTERS
const authRouter = require("./auth.route.js");

// ROUTES USES
router.use("/auth", authRouter);


module.exports = router;
