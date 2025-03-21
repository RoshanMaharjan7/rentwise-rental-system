const express = require("express");
const router = express.Router();

// ROUTERS
const userRouter = require("./users.route.js");
const propertyRouter = require("./property.route.js");
// ROUTES USES
router.use("/users", userRouter);

router.use("/properties", propertyRouter);
module.exports = router;
