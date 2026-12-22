const AppError = require("./appError.js");

module.exports = {
    StudentAlreadyExistsError: new AppError('Student already exists', 400),
    IncorrectCredentials: new AppError('Invalid Credentials', 401)
}