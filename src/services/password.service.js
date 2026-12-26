const AppError = require("../error/appError.js");
const { timingSafeEqual } = require("node:crypto");
// const { clearResetOTP, incrementOTPAttempts, updatePassword, findByResetToken, saveResetOTP } = require("../repo/resetPassword.repository.js");
const { findByEmail } = require("../repo/student.repository.js");
const { hashPassword } = require("../utils/hash.js");
const { hashOTP, generateResetToken, hashResetToken, generateOTP } = require("../utils/otp.js");
const { sendResetPasswordOTP } = require("./email.service.js");
const translate = require("../utils/translate.js");
const {
    clearResetOTP,
    incrementOTPAttempts,
    updatePassword,
    findByResetToken,
    saveResetOTP,
    saveResetToken
} = require("../repo/resetPassword.repository.js");



exports.forgotPassword = async ({ email } = {}, language = "en") => {

    if (!email) {
        throw new AppError("REQUIRED_FIELDS", 400);
    }

    const student = await findByEmail(email);

    if (!student) {
        return {
            message: translate("SUCCESS.OTP_SENT", language)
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

        throw new AppError("SERVER_ERROR", 500);
    }

    return {
        message: translate("SUCCESS.OTP_SENT", language)
    };
};
exports.verifyResetOTP = async ({ email, otp } = {}, language = "en") => {

    if (!email || !otp) {
        throw new AppError("REQUIRED_FIELDS", 400);
    }

    const student = await findByEmail(email);

   if (!student || !student.reset_otp_hash) {
    throw new AppError("INVALID_OTP", 400);
}

    if (student.reset_otp_attempts >= 5) {
        throw new AppError("Too many attempts", 429);
    }

    if (new Date(student.reset_otp_expires_at) <= new Date()) {
        throw new AppError("INVALID_OTP", 400);
    }

const enteredHash = hashOTP(otp);

const enteredBuffer = Buffer.from(enteredHash, "hex");
const savedBuffer = Buffer.from(student.reset_otp_hash, "hex");

const isValid =
    enteredBuffer.length === savedBuffer.length &&
    timingSafeEqual(enteredBuffer, savedBuffer);
    if (!isValid) {
        await incrementOTPAttempts(student.id);

       throw new AppError("INVALID_OTP", 400);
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
    message: translate("SUCCESS.OTP_VERIFIED", language),
    resetToken
    };
};
exports.resetPassword = async ({
    resetToken,
    password,
    rePassword
} = {}, language = "en") => {

    // Validate required fields
    if (!resetToken || !password || !rePassword) {
        throw new AppError("REQUIRED_FIELDS", 400);
    }

    // Check password confirmation
    if (password !== rePassword) {
        throw new AppError("PASSWORD_MISMATCH", 400);
    }

    // Hash reset token
    const tokenHash = hashResetToken(resetToken);

    // Find student using reset token
    const student = await findByResetToken(tokenHash);

    if (!student) {
        throw new AppError("INVALID_OTP", 400);
    }

    // Hash new password
    const hashedPassword = await hashPassword(password);

    // Update password
    const updatedStudent = await updatePassword(
        student.id,
        tokenHash,
        hashedPassword
    );

    if (!updatedStudent) {
        throw new AppError("INVALID_OTP", 400);
    }

    return {
        message: translate("SUCCESS.PASSWORD_CHANGED", language)
    };
};