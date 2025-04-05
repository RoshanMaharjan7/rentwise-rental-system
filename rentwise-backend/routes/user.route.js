const express = require("express");
const router = express.Router();

const { 
    getCurrentUser,
    getUserById,
    getAllUsers,
    updateUserById,
    deleteUserById,
} = require("../controllers/user.controller.js");

const authenicate = require("../middlewares/auth.middleware.js");

router.get("/current-user", authenicate, getCurrentUser);
router.get("/:id", authenicate, getUserById);
router.get("/", authenicate, getAllUsers);
router.put("/:id", authenicate, updateUserById);
router.delete("/:id", authenicate, deleteUserById);

module.exports = router;