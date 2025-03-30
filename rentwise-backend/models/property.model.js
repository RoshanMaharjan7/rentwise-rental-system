const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema(
  {
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String },
    type: {
      type: String,
      enum: ["room", "apartment", "commercial","house"],
      required: true,
    },
    price: { type: Number, required: true },
    securityDeposit: { type: Number, required: true },
    location: { type: String, required: true },
    area: { type: Number, required: true },
    amenities: [{ type: String }],
    numBedrooms: {
      type: Number,
      required: function () {
        return this.type === "apartment";
      },
      default: 0,
    },
    numBathrooms: {
      type: Number,
      required: function () {
        return this.type === "apartment";
      },
      default: 0,
    },
    numHallways: {
      type: Number,
      required: function () {
        return this.type === "apartment";
      },
      default: 0,
    },
    bannerImage: { type: String },
    images: [{ type: String }],
    availability: { type: Boolean, default: true },
    negotiable: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Property", PropertySchema);