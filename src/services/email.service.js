const transporter = require("../config/sendEmail.js");

exports.sendResetPasswordOTP = async (email, otp) => {
    await transporter.sendMail({
        from: process.env.GMAIL_USER,
        to: email,
        subject: "Khotwa - Reset Password",
        html: `
            <h2>Password Reset</h2>
            <p>Your OTP code is:</p>
            <h1>${otp}</h1>
            <p>This code expires in 15 minutes.</p>
        `
    });
};