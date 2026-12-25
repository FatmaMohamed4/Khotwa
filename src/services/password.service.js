const AppError = require("../error/appError.js");
const { timingSafeEqual } = require("node:crypto");
// const { clearResetOTP, incrementOTPAttempts, updatePassword, findByResetToken, saveResetOTP } = require("../repo/resetPassword.repository.js");
const { findByEmail } = require("../repo/student.repository.js");
const { hashPassword } = require("../utils/hash.js");
const { hashOTP, generateResetToken, hashResetToken, generateOTP } = require("../utils/otp.js");
const { sendResetPasswordOTP } = require("./email.service.js");

const {
    clearResetOTP,
    incrementOTPAttempts,
    updatePassword,
    findByResetToken,
    saveResetOTP,
    saveResetToken
} = require("../repo/resetPassword.repository.js");



exports.forgotPassword = async ({ email } = {}) => {

    if (!email) {
        throw new AppError("Email is required", 400);
    }

    const student = await findByEmail(email);

    if (!student) {
        return {
            message: "If the email exists, an OTP will be sent."
        };
    }

    const otp = generateOTP();
    const otpHash = hashOTP(otp);

    const expiresAt = new Date(
        Date.now() + 15 * 60 * 1000
    );

    await saveResetOTP(
        student.id,
        otpHash,
        expiresAt
    );

    try {
        await sendResetPasswordOTP(email, otp);

    } catch (error) {

        await clearResetOTP(student.id);

        console.error("OTP Email Error:", error);

        throw new AppError(
            "Unable to send OTP. Please try again.",
            500
        );
    }

    return {
        message: "If the email exists, an OTP will be sent."
    };
};


exports.verifyResetOTP = async ({ email, otp } = {}) => {

    if (!email || !otp) {
        throw new AppError("Email and OTP are required", 400);
    }

    const student = await findByEmail(email);

   if (!student || !student.reset_otp_hash) {
    throw new AppError("Invalid or expired OTP", 400);
}

    if (student.reset_otp_attempts >= 5) {
        throw new AppError("Too many attempts", 429);
    }

    if (new Date(student.reset_otp_expires_at) <= new Date()) {
        throw new AppError("OTP has expired", 400);
    }

const enteredHash = hashOTP(otp);

const enteredBuffer = Buffer.from(enteredHash, "hex");
const savedBuffer = Buffer.from(student.reset_otp_hash, "hex");

const isValid =
    enteredBuffer.length === savedBuffer.length &&
    timingSafeEqual(enteredBuffer, savedBuffer);
    if (!isValid) {
        await incrementOTPAttempts(student.id);

        throw new AppError("Invalid or expired OTP", 400);
    }

    // OTP صحيح: ننشئ Reset Token
    const resetToken = generateResetToken();

    const tokenHash = hashResetToken(resetToken);

    // صلاحية Reset Token: 10 دقائق
    const expiresAt = new Date(
        Date.now() + 10 * 60 * 1000
    );

await saveResetToken(
    student.id,
    tokenHash,
    expiresAt
);

    return {
        message: "OTP verified successfully",
        resetToken
    };
};

exports.resetPassword = async ({
    resetToken,
    password,
    rePassword
} = {}) => {

    if (!resetToken || !password || !rePassword) {
        throw new AppError("All fields are required", 400);
    }

    if (password !== rePassword) {
        throw new AppError("Passwords do not match", 400);
    }

 

    const tokenHash = hashResetToken(resetToken);

    const student = await findByResetToken(tokenHash);

    if (!student) {
        throw new AppError("Invalid or expired reset token", 400);
    }

    const hashedPassword = await hashPassword(password);

    const updatedStudent = await updatePassword(
        student.id,
        tokenHash,
        hashedPassword
    );

    if (!updatedStudent) {
        throw new AppError("Invalid or expired reset token", 400);
    }

    return {
        message: "Password reset successfully"
    };
};