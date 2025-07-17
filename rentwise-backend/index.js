require("dotenv").config()
const express = require('express');
const connectDB = require('./config/db.js')
const bodyParser = require("body-parser");
const cors = require("cors");


const PORT = process.env.PORT || 5000;
connectDB();

// CORS OPTIONS
const corsOption = {
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:5173",
      "http://localhost:5174",
      "https://rentwise-rental-system.vercel.app",
      "https://www.roshanmaharjan7.com.np",
    ],
    Credential: true,
  };


// ROUTES
const mainRouter = require('./routes/index.route.js');
const app = express();

// MIDDLEWARES
app.use(cors(corsOption));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors(corsOption));
app.use('/api', mainRouter);

// Basic Route
app.get('/',(req, res)=>{
    res.send("This is the backend server for rentwise rental system")
})


// Server
app.listen(PORT,() => {
    console.log(`The server is running on http://localhost:${PORT}`)
})

// Export the app
module.exports = app;
