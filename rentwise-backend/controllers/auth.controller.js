const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const { StatusCodes } = require("http-status-codes");
const { generateOTP, generateToken } = require("../utils/auth.utils");
const { sentEmail } = require("../utils/mailTranspoter");
const { FRONTEND_URL } = require("../config/main.config");

// Auth Controller

// Send OTP Email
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
};

// Send Forgot Password Email
const sendForgotPasswordEmail = async (email, username, OTP) => {
  const redirectUrl = `${FRONTEND_URL}/auth/reset-password?email=${email}&otp=${OTP}`;

  const boilerPlate = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reset Your Password</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            margin: 0;
            padding: 0;
        }
        .container {
            width: 100%;
            max-width: 600px;
            margin: 40px auto;
            background: #ffffff;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
            text-align: center;
        }
        h2 {
            color: #333;
            margin-bottom: 15px;
        }
        p {
            color: #555;
            font-size: 16px;
            line-height: 1.5;
        }
        .link {
            margin: 20px 0;
        }
        .link a {
            display: inline-block;
            font-size: 16px;
            color: #ffffff;
            background: #457b9d;
            padding: 12px 25px;
            border-radius: 5px;
            text-decoration: none;
            font-weight: bold;
            transition: background 0.3s ease;
        }
        .link a:hover {
            background: #457b9d;
        }
        .footer {
            margin-top: 30px;
            font-size: 14px;
            color: #777;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Password Reset Request</h2>
        <p>Hello <strong>${username}</strong>,</p>
        <p>We received a request to reset your password. Click the button below to reset your password:</p>
        <div class="link">
            <a href="${redirectUrl}">Reset Password</a>
        </div>
        <p>If you didn't request this, please ignore this email.</p>
        <p>This link will expire in 10 minutes.</p>
        <p>If you need any assistance, feel free to contact our support team.</p>
        <p class="footer">Best Regards,<br><strong>RentWise Team</strong></p>
    </div>
</body>
</html>

  `;

  await sentEmail(email, boilerPlate, "Reset Your Password", null, null);
};

// Register User
const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    if (!username || !email || !phone || !password) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ success: false, message: "Please fill in all fields" });
    }

    const userFound = await userModel.findOne({ email });

    if (userFound && userFound.isVerified) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ success: false, message: "User with the email already exists" });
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

    return res
      .status(StatusCodes.CREATED)
      .json({ success: true, data: savedUser });
  } catch (error) {
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      error: error.message,
    });
  }
};

// Verify OTP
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

    const token = generateToken({ email: userFound.email, id: userFound._id });

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message: "User verified", token });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, error: error.message });
  }
};

// Resend OTP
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

    await sendOTPEmail(email, userFound.username, OTP);

    return res
      .status(StatusCodes.OK)
      .json({ success: true, message: "OTP resent" });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, error: error.message });
  }
};

// Forgot Password
const forgotPassword = async (req, res) => {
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

    const OTP = generateOTP();

    await userModel.findByIdAndUpdate(userFound._id, { OTP });

    await sendForgotPasswordEmail(email, userFound.username, OTP);

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Reset Password Email sent successfully",
    });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, error: error.message });
  }
};

// Reset Password
const resetPassword = async (req, res) => {
  try {
    const { email, OTP, password } = req.body;

    if (!email || !OTP || !password) {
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

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.findByIdAndUpdate(userFound._id, {
      password: hashedPassword,
    });

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, error: error.message });
  }
};

// Login User
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({success: false,  message: "Please fill in all fields" });
    }

    const OTP = generateOTP();

    const userFound = await userModel.findOneAndUpdate({ email }, { OTP });

    if (!userFound) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ success: false, message: "User not found" });
    }

    if (!userFound.isVerified) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({success: false, message: "User not verified" });
    }

    const passwordMatch = await bcrypt.compare(password, userFound.password);

    if (!passwordMatch) {
      return res
        .status(StatusCodes.UNAUTHORIZED)
        .json({ success: false, message: "Invalid credentials" });
    }

    await sendOTPEmail(userFound.email, userFound.username, OTP);

    return res.status(StatusCodes.OK).json({ success: true, data: userFound });
  } catch (error) {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ success: false, error: error.message });
  }
};

module.exports = {
  register,
  verifyOTP,
  resendOTP,
  login,
  forgotPassword,
  resetPassword,
};
