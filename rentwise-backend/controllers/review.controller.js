const Review = require("../models/review.model");
const { StatusCodes } = require("http-status-codes");

const createReview = async (req, res) => {
  const { reviewMessage, rating, property } = req.body;

  if (!reviewMessage || !rating || !property) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: "Please fill in all fields",
    });
  }

  try {
    const user = req.user.id;

    const review = new Review({ user, reviewMessage, rating, property });
    await review.save();

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Review created successfully",
      review,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error creating review",
      error,
    });
  }
};

const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find();

    if (!reviews) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "No reviews found",
      });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Reviews fetched successfully",
      reviews,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching reviews",
      error,
    });
  }
};

const getReviewByPropertyId = async (req, res) => {
  try {
    const { propertyId } = req.params;

    if (!propertyId) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Property ID is required",
      });
    }

    const reviews = await Review.find({ property: propertyId });

    if (!reviews) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "No reviews found",
      });
    }

    res.status(StatusCodes.OK).json({ reviews });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching reviews",
      error,
    });
  }
};

const getAverageRating = async (req, res) => {  
  try {
    const { propertyId } = req.params;

    if (!propertyId) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Property ID is required",
      });
    }

    const reviews = await Review.find({ property: propertyId });

    if (!reviews) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "No reviews found",
      });
    }

    if (reviews.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        message: "No reviews found",
      });
    }

    const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length;

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Average rating fetched successfully",
      averageRating,
    });

  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Error fetching average rating",
      error,
    });
  }
};

module.exports = { createReview, getReviews, getReviewByPropertyId, getAverageRating };