const studentService = require("../services/student.service");

exports.getAllStudents = async (req, res, next) => {
    try {
        const students = await studentService.getAllStudents();

        return res.status(200).json({
            success: true,
            data: students
        });

    } catch (error) {
        console.error(error);
        next(error);
    }
};


exports.getStudentById = async (req, res, next) => {
    try {
        const student = await studentService.getStudentById(
            req.params.id
        );

        res.status(200).json({
            success: true,
            data: student
        });

    } catch (error) {
        next(error);
    }
};


exports.register = async (req, res, next) => {
    try {
        const { email, phone, name, password } = req.body;

        const student = await studentService.register({
            email,
            phone,
            name,
            password
        });

        res.status(201).json({
            success: true,
            message: "Registered successfully",
            data: student
        });

    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        const result = await studentService.login({
            email,
            password
        });

        return res.status(200).json({
            message: "Login successful",
            data: result
        });

    } catch (error) {
        next(error);
    }
};