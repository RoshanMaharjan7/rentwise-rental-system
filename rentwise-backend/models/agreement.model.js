const mongoose = require('mongoose');


// agreeToTerms
// : 
// true
// landlordAddress
// : 
// "dadsdadadad"
// landlordName
// : 
// "Roshan Maharjan"
// landlordSignature
// : 
// "data:image/png;base64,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"
// leaseEndDate
// : 
// Thu May 22 2025 00:00:00 GMT+0545 (Nepal Time) {}
// leaseStartDate
// : 
// Sat May 10 2025 00:00:00 GMT+0545 (Nepal Time) {}
// monthlyRent
// : 
// "140"
// propertyAddress
// : 
// "Hakha Marg, 44700 Lalitpur Metropolitan City, Nepal"
// propertyDescription
// : 
// "This is a test"
// securityDeposit
// : 
// "10"
// tenantAddress
// : 
// "dadadaadas"
// tenantName
// : 
// "Roshan Maharjan"
// tenantSignature
// : 
// "data:image/png;base64,iV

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
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Agreement", AgreementSchema);