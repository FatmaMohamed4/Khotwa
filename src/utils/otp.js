const crypto = require("crypto");

exports.generateOTP = () => {
    return crypto.randomInt(100000, 1000000).toString();
};

exports.hashOTP = (otp) => {
    return crypto
        .createHmac("sha256", process.env.OTP_SECRET)
        .update(otp)
        .digest("hex");
};

exports.generateResetToken = () => {
    return crypto.randomBytes(32).toString("hex");
};

exports.hashResetToken = (token) => {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
};