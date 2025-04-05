const propertyModel = require("../models/property.model");
const userModel = require("../models/user.model");
const { StatusCodes } = require("http-status-codes");

const createProperty = async (req, res) => {
  try {
    const {
      title,
      description,
      type,
      price,
      securityDeposit,
      area,
      numBedrooms,
      numBathrooms,
      numHallways,
      location,
      amenities,
      bannerImage,
      images,
      negotiable,
    } = req.body;

    if (
      !title ||
      !description ||
      !type ||
      !price ||
      !location ||
      !images ||
      !bannerImage ||
      !amenities ||
      !negotiable ||
      !area
    ) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please fill in all fields" });
    }

    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const property = await new propertyModel({
      title,
      description,
      type,
      price,
      securityDeposit,
      area,
      numBedrooms,
      numBathrooms,
      numHallways,
      location,
      images,
      amenities,
      bannerImage,
      negotiable,
      landlord: user.id,
    }).save();

    return res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Property created successfully",
      data: property,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Property not created",
      error: error.message,
    });
  }
};

const updatePropertyById = async (req, res) => {
  try {
    const {
      title,
      description,
      type,
      price,
      securityDeposit,
      area,
      numBedrooms,
      numBathrooms,
      numHallways,
      location,
      amenities,
      images,
      negotiable,
      availability,
    } = req.body;

    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const property = await propertyModel.findByIdAndUpdate(req.params.id, {
      title,
      description,
      type,
      price,
      securityDeposit,
      location,
      images,
      amenities,
      negotiable,
      area,
      numBedrooms,
      numBathrooms,
      numHallways,
      availability,
      negotiable,
      landlord: user._id,
    });
    return res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Property updated successfully",
      data: property,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Property not updated",
      error: error.message,
    });
  }
};

// Validation still left
const deletePropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide property id" });
    }

    const property = await propertyModel.findByIdAndDelete(id);

    if (!property) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Property not found" });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Property deleted successfully",
      data: property,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Property not deleted",
      error: error.message,
    });
  }
};

const getMyProperties = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const properties = await propertyModel.find({ landlord: user.id });

    if (!properties) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Properties not found" });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Properties found",
      data: properties,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Properties not found",
      error: error.message,
    });
  }
};

const getPropertiesByLandlordId = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide landlord id" });
    }

    const properties = await propertyModel.find({ landlord: id });

    if (!properties) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Properties not found" });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Properties found",
      data: properties,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Properties not found",
      error: error.message,
    });
  }
};

const getProperties = async (req, res) => {
  try {
    // get query params
    let {
      search,
      page,
      limit,
      sort,
      minPrice,
      maxPrice,
      propertyType,
      bedrooms,
      bathrooms,
      location,
    } = req.query;

    // if page or limit is not a number, set to 1 or 10 respectively
    page = isNaN(Number(page)) ? 1 : Number(page);
    limit = isNaN(Number(limit)) ? 10 : Number(limit);

    // get total properties
    const totalProperties = await propertyModel.countDocuments({
      availability: true,
    });

    // get total pages
    const totalPages = Math.ceil(totalProperties / limit);

    // if page is greater than total pages, return bad request
    if (page > totalPages) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: `Page number exceeds total number of pages: ${totalPages}`,
        data: [],
      });
    }

    // get filters
    let filters = { availability: true };

    // if search is provided, add to filters
    if (search) {
      filters.$or = [
        { title: { $regex: search, $options: "i" } },
        { "location.title": { $regex: search, $options: "i" } }, // Correct way
      ];
    }

    // if location is provided, add to filters
    if (location) {
      filters.location = { $regex: location, $options: "i" };
    }

    // if minPrice and maxPrice are provided, add to filters
    if (minPrice && maxPrice) {
      filters.price = { $gte: minPrice, $lte: maxPrice };
    } else {
      if (minPrice) {
        filters.price = { $gte: minPrice };
      }

      if (maxPrice) {
        filters.price = { $lte: maxPrice };
      }
    }

    if (propertyType) {
      filters.type = propertyType;
    }

    // if bedrooms is provided, add to filters
    if (bedrooms) {
      if (bedrooms === "5+") {
        filters.numBedrooms = { $gte: 5 };
      } else {
        filters.numBedrooms = Number(bedrooms);
      }
    }

    if (bathrooms) {
      if (bathrooms === "2+") {
        filters.numBathrooms = { $gte: 2 };
      } else {
        filters.numBathrooms = Number(bathrooms);
      }
    }

    // get properties
    let properties = await propertyModel
      .find(filters)
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("landlord");

    // return properties
    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Properties found",
      data: {
        page,
        limit,
        totalPages,
        totalProperties,
        properties,
      },
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Properties not found",
      error: error.message,
    });
  }
};

const getAllProperties = async (req, res) => {
  try {
    const properties = await propertyModel.find();

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Properties found",
      data: properties,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Properties not found",
      error: error.message,
    });
  }
};

const getPropertyById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide property id" });
    }

    const property = await propertyModel.findById(id).populate("landlord");

    if (!property) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Property not found" });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Property found",
      data: property,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Property not found",
      error: error.message,
    });
  }
};

const getLatestProperties = async (req, res) => {
  try {
    const properties = await propertyModel
      .find({ availability: true })
      .sort({ createdAt: -1 })
      .limit(6)
      .populate("landlord");

    if (!properties) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Properties not found" });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Properties found",
      data: properties,
    });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Properties not found",
      error: error.message,
    });
  }
};

module.exports = {
  createProperty,
  getProperties,
  getPropertyById,
  getAllProperties,
  getMyProperties,
  getPropertiesByLandlordId,
  updatePropertyById,
  deletePropertyById,
  getLatestProperties,
};
