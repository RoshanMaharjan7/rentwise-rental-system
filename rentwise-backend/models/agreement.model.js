const mongoose = require('mongoose');

// Define the schema for rental agreements
const AgreementSchema = new mongoose.Schema(
    {
        // Reference to the booking associated with this agreement
        bookingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Booking",
            required: true,
        },
        // Reference to the property involved in the agreement
        propertyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Property",
            required: true,
        },
        // Tenant's full name
        tenantName: {
            type: String,
            required: true,
        },
        // Tenant's address
        tenantAddress: {
            type: String,
            required: true,
        },
        // Landlord's full name
        landlordName: {
            type: String,
            required: true,
        },
        // Landlord's address
        landlordAddress: {
            type: String,
            required: true,
        },
        // Address of the property being rented
        propertyAddress: {
            type: String,
            required: true,
        },
        // Description of the property
        propertyDescription: {
            type: String,
            required: true,
        },
        // Monthly rent amount
        monthlyRent: {
            type: Number,
            required: true,
        },
        // Security deposit amount
        securityDeposit: {
            type: Number,
            required: true,
        },
        // Start date of the lease
        leaseStartDate: {
            type: Date,
            required: true,
        },
        // End date of the lease
        leaseEndDate: {
            type: Date,
            required: true,
        },
        // Tenant's signature (can be a file path, URL, or base64 string)
        tenantSignature: {
            type: String, 
            default: ""
        },
        // Landlord's signature (can be a file path, URL, or base64 string)
        landlordSignature: {
            type: String, 
            default: ""
        },
        // Status of the agreement (verified, pending, or rejected)
        status: {
            type: String,
            enum: ["verified", "pending", "rejected"],
            default: "pending",
        }
    },
    // Automatically add createdAt and updatedAt timestamps
    { timestamps: true }
);

// Export the model
module.exports = mongoose.model("Agreement", AgreementSchema);
