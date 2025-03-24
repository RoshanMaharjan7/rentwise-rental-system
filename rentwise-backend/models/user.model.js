const mongoose = require("mongoose");

// User Schema
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    profilePicture: {
      type: String,
      default: "",
    },
    OTP: {
      type: String,
      default: "",
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Transform User Object
userSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    delete returnedObject.password;
    delete returnedObject.OTP;
  },
});

// Transform User Object
userSchema.set("toObject", {
  transform: (document, returnedObject) => {
    delete returnedObject.password;
    delete returnedObject.OTP;
  },
});

// Export User Model
module.exports = mongoose.model("User", userSchema);
