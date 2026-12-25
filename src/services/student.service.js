const AppError = require("../error/appError.js");
const { StudentAlreadyExistsError ,RequiredAllError, IncorrectCredentials} = require("../error/studentError.js");
const StudentResponseDTO = require("../models/dto/student-response.dto.js");
const studentRepository = require("../repo/student.repository.js");
const { hashPassword ,comparePassword} = require("../utils/hash.js");
const {createAccessToken, createRefreshToken}  = require('../utils/jwt.js')


exports.getAllStudents = async () => {
    const students = await studentRepository.findAll();
    return students.map(student => new StudentResponseDTO(student));
};

exports.getStudentById = async (id) => {
    const student = await studentRepository.findById(id);

    if (!student) {
       throw new AppError("INVALID_CREDENTIALS", 400);
    }

    return new StudentResponseDTO(student);
};

exports.register = async ({ email, phone, name, password }) => {

    // 1. Check if password exists
    if (!name || !email || !phone || !password) {
       throw new AppError("REQUIRED_FIELDS", 400);
    }

    // 2. Check if email already exists
    const exists = await studentRepository.findByEmail(email);

    if (exists) {
        throw new AppError("EMAIL_EXISTS", 400);
    }

    // 3. Hash password
    const hashedPassword = await hashPassword(password);

    // 4. Create student
  const student = await studentRepository.create(
    email,
    phone,
    name,
    hashedPassword
);

    // 5. Return safe student data
    return new StudentResponseDTO(student);
};


// exports.login = async ({ email, password }) => {

//     if (!email || !password) {
//         throw  RequiredAllError()
//     }

//     const student = await studentRepository.findByEmail(email);

//     if (!student) {
//         throw IncorrectCredentials();
//     }

//     const isPasswordValid = await comparePassword(
//         password,
//         student.password
//     );

//     if (!isPasswordValid) {
//         throw IncorrectCredentials();
//     }

//     const accessToken = createAccessToken(student);
//     const refreshToken = createRefreshToken(student);

//     return {
//         student: new StudentResponseDTO(student),
//         accessToken,
//         refreshToken
//     };
// };


exports.login = async ({ identifier, password }) => {

    if (!identifier || !password) {
        throw RequiredAllError();
    }

    const student = await studentRepository.findByEmailOrPhone(identifier);

    if (!student) {
        throw new AppError("INVALID_CREDENTIALS", 400);
    }

    const isPasswordValid = await comparePassword(
        password,
        student.password
    );

    if (!isPasswordValid) {
        throw new AppError("INVALID_CREDENTIALS", 400);
    }

    const accessToken = createAccessToken(student);
    const refreshToken = createRefreshToken(student);

    return {
        student: new StudentResponseDTO(student),
        accessToken,
        refreshToken
    };
};