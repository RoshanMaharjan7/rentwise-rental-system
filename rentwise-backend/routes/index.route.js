const express = require("express");
const router = express.Router();

// ROUTERS
const userRouter = require("./users.route.js");

// ROUTES USES
router.use("/users", userRouter);


module.exports = router;
