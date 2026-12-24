const AppError = require("./appError.js");

module.exports = {
    StudentAlreadyExistsError: () =>
        new AppError("Email or phone already exists", 409),

    IncorrectCredentials: () =>
        new AppError("Invalid email/phone or password", 401),

    RequiredAllError: () =>
        new AppError("All fields are required", 400)
};