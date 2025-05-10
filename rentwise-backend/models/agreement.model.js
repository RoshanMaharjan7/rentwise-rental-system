const mongoose = require('mongoose');


const AgreementSchema = new mongoose.Schema(
    {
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
        tenantName: {
            type: String,
            required: true,
        },
        tenantAddress: {
            type: String,
            required: true,
        },
        landlordName: {
            type: String,
            required: true,
        },
        landlordAddress: {
            type: String,
            required: true,
        },
        propertyAddress: {
            type: String,
            required: true,
        },
        propertyDescription: {
            type: String,
            required: true,
        },
        monthlyRent: {
            type: Number,
            required: true,
        },
        securityDeposit: {
            type: Number,
            required: true,
        },
        leaseStartDate: {
            type: Date,
            required: true,
        },
        leaseEndDate: {
            type: Date,
            required: true,
        },
        tenantSignature:{
          type:String, 
          default:""
        },
        landlordSignature:{
          type:String, 
          default:""
        },
        status: {
            type: String,
            enum: ["verified", "pending", "rejected"],
            default: "pending",
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Agreement", AgreementSchema);