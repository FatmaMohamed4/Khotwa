const { forgotPassword, verifyResetOTP, resetPassword } = require("../services/password.service.js");

exports.forgotPassword = async (req, res, next) => {
    try {
        const result = await forgotPassword(req.body);

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};


exports.verifyResetOTP = async (req, res, next) => {
    try {
        const result = await verifyResetOTP(req.body);

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};


exports.resetPassword = async (req, res, next) => {
    try {
        const result = await resetPassword({
            ...req.body,
            resetToken: req.headers["x-reset-token"]
        });

        return res.status(200).json(result);
    } catch (error) {
        next(error);
         console.log(error.stack);
    }
};