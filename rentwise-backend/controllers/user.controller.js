const userModel = require("../models/user.model");
const { StatusCodes } = require("http-status-codes");

// Get current user information
const getCurrentUser = async (req, res) => {
  try {
    const user = req.user;

    const userData = await userModel.findById(user.id);

    if (!userData) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "User not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "User retrieved successfully",
      data: userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const userData = await userModel.findById(id);

    if (!userData) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "User not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "User retrieved successfully",
      data: userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
}

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find({});

    if (!users || users.length === 0) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "No users found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Users retrieved successfully",
      data: users,
    });
  } catch (error) {
    console.error(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// Update users by ID
const updateUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, email, phone, profilePicture, isVerified } = req.body;

    const userData = await userModel.findByIdAndUpdate(
      id,
      {
        username,
        email,
        phone,
        profilePicture,
        isVerified,
      },
      { new: true }
    );

    if (!userData) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "User not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "User updated successfully",
      data: userData,
    });
  } catch (error) {
    console.error(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
}

// Delete user by ID
const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const userData = await userModel.findByIdAndDelete(id);

    if (!userData) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "User not found",
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Internal server error",
    });
  }
};




module.exports = {
  getCurrentUser,
  getUserById,
  getAllUsers,
  updateUserById,
  deleteUserById,
};