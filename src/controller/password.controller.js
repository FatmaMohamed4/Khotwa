const { forgotPassword, verifyResetOTP, resetPassword } = require("../services/password.service.js");

exports.forgotPassword = async (req, res, next) => {
    try {
        const result = await forgotPassword(
            req.body,
            req.language
        );

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};


exports.verifyResetOTP = async (req, res, next) => {
    try {
        const result = await verifyResetOTP(req.body,req.language);

        return res.status(200).json(result);

    } catch (error) {
        next(error);
    }
};


exports.resetPassword = async (req, res, next) => {
    try {
        const result = await resetPassword({
            resetToken: req.headers["x-reset-token"],
            password: req.body?.password,
            rePassword: req.body?.rePassword
        }, req.language);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        next(error);
    }
};