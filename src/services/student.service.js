const { StudentAlreadyExistsError } = require("../error/studentError.js");
const StudentResponseDTO = require("../models/dto/student-response.dto.js");
const studentRepository = require("../repo/student.repository.js");
const { hashPassword } = require("../utils/hash.js");

exports.getAllStudents = async () => {
    const students = await studentRepository.findAll();
    return students.map(student => new StudentResponseDTO(student));
};

exports.getStudentById = async (id) => {
    const student = await studentRepository.findById(id);

    if (!student) {
        const error = new Error("Student not found");
        error.statusCode = 404;
        throw error;
    }

    return new StudentResponseDTO(student);
};

exports.register = async ({ email, phone, name, password }) => {

    // 1. Check if password exists
    if (!name || !email || !phone || !password) {
        const error = new Error("All fields are required");
        error.statusCode = 400;
        throw error;
    }

    // 2. Check if email already exists
    const exists = await studentRepository.findByEmail(email);

    if (exists) {
        throw new StudentAlreadyExistsError();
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
