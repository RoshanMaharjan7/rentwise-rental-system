const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const { StatusCodes } = require("http-status-codes");
const { generateOTP, generateToken } = require("../utils/auth.utils");
const { sentEmail } = require("../utils/mailTranspoter");

const sendOTPEmail = async (email, username, OTP) => {

  const boilerPlate = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>OTP Verification</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 20px auto;
            background: #ffffff;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            text-align: center;
        }
        h2 {
            color: #333;
        }
        p {
            color: #555;
            font-size: 16px;
        }
        .otp {
            font-size: 24px;
            font-weight: bold;
            color: #ff6600;
            padding: 10px 20px;
            background: #f3f3f3;
            display: inline-block;
            border-radius: 5px;
            margin: 20px 0;
        }
        .footer {
            margin-top: 20px;
            font-size: 14px;
            color: #777;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>OTP Verification</h2>
        <p>Hello <strong>${username}</strong>,</p>
        <p>Your One-Time Password (OTP) for verification is:</p>
        <div class="otp">${OTP}</div>
        <p>This OTP is valid for 10 minutes. Do not share it with anyone.</p>
        <p>If you didn&apos;t request this, please ignore this email.</p>
        <p class="footer">Thank you,<br>Team</p>
    </div>
</body>
</html>
`;

  await sentEmail(email, boilerPlate, "OTP Verification", null, null);
}

const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;


    if (!username || !email || !phone || !password) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please fill in all fields" });
    }

    const userFound = await userModel.findOne({ email });

    if (userFound && userFound.isVerified) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "User already exists" });
    } else {
      await userModel.deleteMany({ email });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const OTP = generateOTP();

    const savedUser = await new userModel({
      username,
      email,
      password: hashedPassword,
      phone,
      OTP,
    }).save();

    await sendOTPEmail(email, username, OTP);

    return res.status(StatusCodes.CREATED).json({ data: savedUser });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { email, OTP } = req.body;

    if (!email || !OTP) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please fill in all fields" });
    }

    const userFound = await userModel.findOne({ email, OTP });

    if (!userFound) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "User not found" });
    }

    await userModel.findByIdAndUpdate(userFound._id, {
      OTP: "",
      isVerified: true,
    });

    return res.status(StatusCodes.OK).json({ message: "User verified" });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

const resendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please fill in all fields" });
    }

    const userFound = await userModel.findOne({ email });

    if (!userFound) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "User not found" });
    }

    if (userFound.isVerified) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "User already verified" });
    }

    const OTP = generateOTP();

    await userModel.findByIdAndUpdate(userFound._id, { OTP });

    return res.status(StatusCodes.OK).json({ message: "OTP resent" });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Please fill in all fields" });
    }

    const userFound = await userModel.findOne({ email });

    if (!userFound) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "User not found" });
    }

    if (!userFound.isVerified) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "User not verified" });
    }

    const passwordMatch = await bcrypt.compare(password, userFound.password);

    if (!passwordMatch) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ error: "Invalid credentials" });
    }

    const token = generateToken({ email: userFound.email, id: userFound._id });

    return res.status(StatusCodes.OK).json({ data: userFound, token });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};

module.exports = {
  register,
  verifyOTP,
  resendOTP,
  login,
};
