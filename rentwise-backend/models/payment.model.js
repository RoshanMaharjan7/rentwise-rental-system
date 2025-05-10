const mongoose = require('mongoose');

const PaymentSchema = new mongoose.Schema(  
    {
        tenantId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        landlordId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        bookingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking",
            required: true,
        },
        propertyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Property",
            required: true,
        },
        price:{
            type: Number,
            required: true,
        },
        securityDeposit: {
            type: Number,
            required: true,
        },
        paymentDate: {
            type: Date,
            default: "",
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid"],
            default: "pending",
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Payment", PaymentSchema);