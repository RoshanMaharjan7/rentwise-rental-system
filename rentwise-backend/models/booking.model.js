const mongoose = require("mongoose");

// Booking DB Schema
const BookingSchema = new mongoose.Schema(
  {
    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed", "cancelled"],
      default: "pending",
    },
    visitDate: { type: Date, required: true },
    prefferedTime: { type: String, required: true },
    information: {
      type: String,
      default: "",
    },
    prefferedContact: {
      type: String,
      enum: ["email", "phone"],
      default: "email",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", BookingSchema);