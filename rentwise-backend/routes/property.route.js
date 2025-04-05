const express = require("express");
const router = express.Router();

const {
  createProperty,
  getProperties,
  getPropertyById,
  getAllProperties,
  getMyProperties,
  getPropertiesByLandlordId,
  updatePropertyById,
  deletePropertyById,
  getLatestProperties,
} = require("../controllers/property.controller.js");

const authenicate = require("../middlewares/auth.middleware.js");

router.post("/", authenicate, createProperty);
router.get("/", getProperties);
router.get("/all", getAllProperties);
router.get("/my", authenicate, getMyProperties);
router.get("/landlord/:id", getPropertiesByLandlordId);
router.get("/latest", getLatestProperties);
router.get("/:id", getPropertyById);
router.put("/:id", authenicate, updatePropertyById);
router.delete("/:id", authenicate, deletePropertyById);

module.exports = router;