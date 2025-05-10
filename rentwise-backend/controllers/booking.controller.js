const bookingModel = require("../models/booking.model");
const { StatusCodes } = require("http-status-codes");

// Function to create a new booking
const createBooking = async (req, res) => {
  try {
    const {
      landlord,
      property,
      visitDate,
      prefferedTime,
      information,
      prefferedContact,
    } = req.body;

    if (
      !landlord ||
      !property ||
      !visitDate ||
      !prefferedTime ||
      !prefferedContact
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

    const booking = await bookingModel.create({
      tenant: user.id,
      landlord,
      property,
      visitDate,
      prefferedTime,
      information,
      prefferedContact,
    });

    res.status(StatusCodes.CREATED).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error creating booking",
      error,
    });
  }
};

// Function to get bookings of the logged-in user
const getMyBookings = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const bookings = await bookingModel.find({ tenant: user.id });

    if (bookings.length === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No bookings found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Bookings fetched successfully",
      bookings,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching bookings",
      error,
    });
  }
};

// Function to get appointments for the landlord
const getMyAppointments = async (req, res) => {
  try {
    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const appointments = await bookingModel.find({ landlord: user.id });

    if (appointments.length === 0) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "No appointments found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Appointments fetched successfully",
      appointments,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching appointments",
      error,
    });
  }
};

// Function to update the status of a booking
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Status is required" });
    }

    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const booking = await bookingModel.findById(id);

    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    if (booking.landlord.toString() !== user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({
          error: "Access denied. You are not the landlord of this booking",
        });
    }

    booking.status = status;
    await booking.save();

    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Booking status updated successfully",
      booking,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error updating booking status",
      error,
    });
  }
};

// Function to delete a booking
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const booking = await bookingModel.findById(id);

    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    if (booking.landlord.toString() !== user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({
          error: "Access denied. You are not the landlord of this booking",
        });
    }

    await booking.deleteOne();

    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Booking deleted successfully",
      booking,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error deleting booking",
      error,
    });
  }
};

const getBookingById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = req.user;

    if (!user) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Access denied. No token provided" });
    }

    const booking = await bookingModel
      .findById(id)
      .populate("tenant landlord property");

    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    if (booking.landlord._id.toString() !== user.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({
          error: "Access denied. You are not the landlord of this booking",
        });
    }

    res.status(StatusCodes.OK).json({
      success: true,
      message: "Booking fetched successfully",
      booking,
    });
  } catch (error) {
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "Error fetching booking",
      error,
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getMyAppointments,
  updateBookingStatus,
  deleteBooking,
  getBookingById,
};
