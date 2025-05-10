const agreementModel = require("../models/agreement.model.js");
const paymentModel = require("../models/payment.model.js");
const bookingModel = require("../models/booking.model.js");
const { StatusCodes } = require("http-status-codes");

const createAgreement = async (req, res) => {
  try {
    const {
      bookingId,
      propertyId,
      tenantName,
      tenantAddress,
      landlordName,
      landlordAddress,
      monthlyRent,
      securityDeposit,
      propertyDescription,
      propertyAddress,
      leaseStartDate,
      leaseEndDate,
      tenantSignature,
      landlordSignature,
    } = req.body;

    if (
      !bookingId ||
      !propertyId ||
      !tenantName ||
      !tenantAddress ||
      !landlordName ||
      !landlordAddress ||
      !monthlyRent ||
      !securityDeposit ||
      !propertyDescription ||
      !leaseStartDate ||
      !leaseEndDate ||
      !propertyAddress ||
      !tenantSignature ||
      !landlordSignature
    ) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please fill in all fields" });
    }

    const agreement = await agreementModel.create({
      bookingId,
      propertyId,
      tenantName,
      tenantAddress,
      landlordName,
      landlordAddress,
      monthlyRent,
      securityDeposit,
      propertyDescription,
      leaseStartDate,
      leaseEndDate,
      propertyAddress,
      tenantSignature,
      landlordSignature,
    });

    await bookingModel.findByIdAndUpdate(
      bookingId,
      { status: "completed" },
      { new: true }
    );

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Agreement created successfully",
      agreement,
    });
  } catch (error) {
    console.error("Error creating agreement:", error);
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error creating agreement",
      error,
    });
  }
};

const getAgreementById = async (req, res) => {
  try {
    const { id } = req.params;

    const agreement = await agreementModel.findById(id);

    if (!agreement) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Agreement not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Agreement retrieved successfully",
      agreement,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error retrieving agreement",
      error,
    });
  }
};

const getAllAgreements = async (req, res) => {
  try {
    const agreements = await agreementModel.find({});

    if (agreements.length === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No agreements found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Agreements retrieved successfully",
      agreements,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error retrieving agreements",
      error,
    });
  }
};

const updateAgreementStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a status" });
    }

    const agreement = await agreementModel.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate("bookingId");

    if (!agreement) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Agreement not found" });
    } 

    if(status === "verified") {
      await paymentModel.create({
      tenantId: agreement.bookingId.tenant,
      landlordId: agreement.bookingId.landlord,
      bookingId: agreement.bookingId._id,
      propertyId: agreement.propertyId,
      price: agreement.monthlyRent,
      securityDeposit: agreement.securityDeposit,
    });
    }

    

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Agreement status updated successfully",
      agreement,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error updating agreement status",
      error,
    });
  }
}

module.exports = {
  createAgreement,
  getAgreementById,
  getAllAgreements,
  updateAgreementStatus,
};
