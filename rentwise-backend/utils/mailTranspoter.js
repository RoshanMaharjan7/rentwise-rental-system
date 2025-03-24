const nodemailer = require('nodemailer');
const { StatusCodes } = require('http-status-codes');

// Mailer Config
const mailerConfig = {
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: process.env.email,
        pass: process.env.password,
    },
};

// Send Email
const sentEmail = async (email, boilerPlate, subject, cc, bcc) => {
    try {

        if (!email || !boilerPlate || !subject) {
            console.log('Missing required parameters');
            return;
        }

        const transporter = nodemailer.createTransport(mailerConfig);

        const info = await transporter.sendMail({
            from: process.env.email,
            to: email,
            subject: subject,
            html: boilerPlate,
            cc,
            bcc,
        });

        console.log('Email has been sent successfully');
        console.log(info);
    } catch (error) {
        console.error('Error sending email:', error);
            return res
            .status(StatusCodes.INTERNAL_SERVER_ERROR)
            .json({ success: false, message: "Error sending email" });
    }
};

// Generate Pin
const generatePin = () => {
    return Math.floor(100000 + Math.random() * 900000);
};

// Export Mail Transporter
module.exports = { sentEmail, generatePin };
