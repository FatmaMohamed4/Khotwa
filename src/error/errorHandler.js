const translate = require("../utils/translate.js");

module.exports = (err, req, res, next) => {
    console.error(err);

    const statusCode = err.statusCode || 500;

    const message = translate(
        `ERROR.${err.code || "SERVER_ERROR"}`,
        req.language
    );

    return res.status(statusCode).json({
        success: false,
        message
    });
};