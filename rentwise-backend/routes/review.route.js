const express = require("express");
const router = express.Router();

const authenicate = require("../middlewares/auth.middleware");
const { createReview, getReviews, getReviewByPropertyId, getAverageRating } = require("../controllers/review.controller");

router.post("/", authenicate, createReview);
router.get("/", getReviews);
router.get("/:propertyId", getReviewByPropertyId);
router.get("/:propertyId/average-rating", getAverageRating);


module.exports = router;