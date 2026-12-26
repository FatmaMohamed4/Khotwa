
const AppError = require("../error/appError.js");
const StudentResponseDTO = require("../models/dto/student-response.dto.js");
const studentRepository = require("../repo/student.repository.js");

const { hashPassword, comparePassword } = require("../utils/hash.js");
const { createAccessToken, createRefreshToken } = require("../utils/jwt.js");
const translate = require("../utils/translate.js");

exports.getAllStudents = async (language = "en") => {
    const students = await studentRepository.findAll();

    return {
        message: translate("SUCCESS.STUDENTS_FETCHED", language),
        students: students.map(
            student => new StudentResponseDTO(student)
        )
    };
};

exports.getStudentById = async (id, language = "en") => {
    const student = await studentRepository.findById(id);

    if (!student) {
        throw new AppError("STUDENT_NOT_FOUND", 404);
    }

    return {
        message: translate("SUCCESS.STUDENT_FETCHED", language),
        student: new StudentResponseDTO(student)
    };
};

exports.register = async (
    { email, phone, name, password } = {},
    language = "en"
) => {

    if (!name || !email || !phone || !password) {
        throw new AppError("REQUIRED_FIELDS", 400);
    }

    const exists = await studentRepository.findByEmail(email);

    if (exists) {
        throw new AppError("EMAIL_EXISTS", 409);
    }

    const phoneExists = await studentRepository.findByPhone(phone);

if (phoneExists) {
    throw new AppError("PHONE_EXISTS", 409);
}

    const hashedPassword = await hashPassword(password);

    const student = await studentRepository.create(
        email,
        phone,
        name,
        hashedPassword
    );

    return {
        message: translate("SUCCESS.REGISTERED", language),
        student: new StudentResponseDTO(student)
    };
};

exports.login = async (
    { identifier, password },
    language = "en"
) => {

    if (!identifier || !password) {
        throw new AppError("REQUIRED_FIELDS", 400);
    }

    const student = await studentRepository.findByEmailOrPhone(identifier);

    if (!student) {
        throw new AppError("INVALID_CREDENTIALS", 401);
    }

    const isPasswordValid = await comparePassword(
        password,
        student.password
    );

    if (!isPasswordValid) {
        throw new AppError("INVALID_CREDENTIALS", 401);
    }

    const accessToken = createAccessToken(student);
    const refreshToken = createRefreshToken(student);

    return {
        message: translate("SUCCESS.LOGIN", language),
        student: new StudentResponseDTO(student),
        accessToken,
        refreshToken
    };
};


exports.deleteStudent = async (email, language = "en") => {

    // if (!email) {
    //     throw new AppError("REQUIRED_FIELDS", 400);
    // }

    const student = await studentRepository.findByEmail(email);

    if (!student) {
        throw new AppError("STUDENT_NOT_FOUND", 404);
    }

    await studentRepository.deleteByEmail(email);

    return {
        message: translate("SUCCESS.STUDENT_DELETED", language)
    };
};