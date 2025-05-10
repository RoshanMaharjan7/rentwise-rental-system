const paymentModel = require("../models/payment.model.js");
const { StatusCodes } = require("http-status-codes");

 const getTentantPayments = async (req, res) => {
  try {
    const { tenantId } = req.params;

    if (!tenantId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a tenant ID" });
    }

    const payments = await paymentModel.find({ tenantId });

    if (!payments) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No payments found for this tenant" });
    }

    if (payments.length === 0) {
      return res
        .status(StatusCodes.OK)
        .json([]);
    }

    return res.status(StatusCodes.OK).json(payments);
  } catch (error) {
    console.error("Error fetching tenant payments:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

 const getLandlordPayments = async (req, res) => {
  try {
    const { landlordId } = req.params;

    if (!landlordId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a landlord ID" });
    }

    const payments = await paymentModel.find({ landlordId });

    if (!payments) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No payments found for this landlord" });
    }

    if (payments.length === 0) {
      return res
        .status(StatusCodes.OK)
        .json([]);
    }

    return res.status(StatusCodes.OK).json(payments);
  } catch (error) {
    console.error("Error fetching landlord payments:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};
 const updatePaymentStatus = async (req, res) => {
  try {
    const { paymentId } = req.params;
    const { status } = req.body;

    if (!paymentId || !status) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a payment ID and status" });
    }

    const payment = await paymentModel.findByIdAndUpdate(
      paymentId,
      { paymentStatus: status },
      { new: true }
    );

    if (!payment) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Payment not found" });
    }

    return res.status(StatusCodes.OK).json(payment);
  } catch (error) {
    console.error("Error updating payment status:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

const getPaymentById = async (req, res) => {
  try {
    const { paymentId } = req.params;

    if (!paymentId) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please provide a payment ID" });
    }

    const payment = await paymentModel.findById(paymentId);

    if (!payment) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Payment not found" });
    }

    return res.status(StatusCodes.OK).json(payment);
  } catch (error) {
    console.error("Error fetching payment:", error);
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Internal server error" });
  }
};

module.exports = {
  getTentantPayments,
  getLandlordPayments,
  updatePaymentStatus,
    getPaymentById,
};