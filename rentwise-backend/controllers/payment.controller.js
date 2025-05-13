const paymentModel = require("../models/payment.model.js");
const { StatusCodes } = require("http-status-codes");

// This function retrieves all payments made by a specific tenant
const getTentantPayments = async (req, res) => {
  try {
    const { tenantId } = req.params;

    // Validate tenantId
    if (!tenantId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a tenant ID" });
    }

    // Find all payments by tenantId
    const payments = await paymentModel.find({ tenantId });

    // Handle case if payments not found
    if (!payments) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No payments found for this tenant" });
    }

    // Handle case if no payments exist
    if (payments.length === 0) {
      return res
        .status(StatusCodes.OK)
        .json([]);
    }

    // Return payments
    return res.status(StatusCodes.OK).json(payments);
  } catch (error) {
    // Handle server error
    console.error("Error fetching tenant payments:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

// This function retrieves all payments made to a specific landlord
const getLandlordPayments = async (req, res) => {
  try {
    const { landlordId } = req.params;

    // Validate landlordId
    if (!landlordId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a landlord ID" });
    }

    // Find all payments by landlordId
    const payments = await paymentModel.find({ landlordId });

    // Handle case if payments not found
    if (!payments) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No payments found for this landlord" });
    }

    // Handle case if no payments exist
    if (payments.length === 0) {
      return res
        .status(StatusCodes.OK)
        .json([]);
    }

    // Return payments
    return res.status(StatusCodes.OK).json(payments);
  } catch (error) {
    // Handle server error
    console.error("Error fetching landlord payments:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

// This function updates the status of a specific payment
const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { status } = req.body;

    // Validate paymentId and status
    if (!paymentId || !status) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a payment ID and status" });
    }

    // Update payment status
    const payment = await paymentModel.findByIdAndUpdate(
      paymentId,
      { paymentStatus: status },
      { new: true }
    );

    // Handle case if payment not found
    if (!payment) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Payment not found" });
    }

    // Return updated payment
    return res.status(StatusCodes.OK).json(payment);
  } catch (error) {
    // Handle server error
    console.error("Error updating payment status:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

// This function retrieves a payment by its ID
const getPaymentById = async (req, res) => {
  try {
    const { paymentId } = req.params;

    // Validate paymentId
    if (!paymentId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a payment ID" });
    }

    // Find payment by ID
    const payment = await paymentModel.findById(paymentId);

    // Handle case if payment not found
    if (!payment) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Payment not found" });
    }

    // Return payment
    return res.status(StatusCodes.OK).json(payment);
  } catch (error) {
    // Handle server error
    console.error("Error fetching payment:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

// Export all payment controller functions
module.exports = {
  getTentantPayments,
  getLandlordPayments,
  updatePaymentStatus,
  getPaymentById,
};
