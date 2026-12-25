class AppError extends Error {
    constructor(code, statusCode) {
        super(code);

        this.name = "AppError";
        this.code = code;
        this.statusCode = statusCode;

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = AppError;