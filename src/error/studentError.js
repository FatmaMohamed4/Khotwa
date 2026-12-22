const AppError = require("./appError.js");

module.exports = {
    StudentAlreadyExistsError: new AppError('ُError in email or password', 400),
    IncorrectCredentials: new AppError('Invalid Credentials', 401),
    RequiredAllError : new AppError('All fields all required',401)
}