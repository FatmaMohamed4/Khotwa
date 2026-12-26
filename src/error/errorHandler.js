const translate = require("../utils/translate");

module.exports = (err, req, res, next) => {

    let code = err.code;

    if (code === "23505") {
        code = "EMAIL_EXISTS";
    }

    const statusCode = err.statusCode || 500;

    const message = translate(
        `ERROR.${code || "SERVER_ERROR"}`,
        req.language
    );

    return res.status(statusCode).json({
        success: false,
        message
    });
};