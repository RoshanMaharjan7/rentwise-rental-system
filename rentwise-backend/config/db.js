const mongoose = require("mongoose");

// Connect to MongoDB
const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(process.env.MONGO_URI);
    console.log(connectionInstance.connection.host);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

// Export Connect DB
module.exports = connectDB;