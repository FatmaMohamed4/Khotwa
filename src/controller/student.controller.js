
const studentService = require("../services/student.service.js");

exports.getAllStudents = async (req, res, next) => {
    try {
         const result = await studentService.getAllStudents(req.language);

        return res.status(200).json({
            success: true,
            ...result
        });
    } catch (error) {
        next(error);
    }
};

exports.getStudentById = async (req, res, next) => {
    try {
        const result = await studentService.getStudentById(
            req.params.id,
            req.language
        );

        return res.status(200).json({
            success: true,
            ...result
        });
    } catch (error) {
        next(error);
    }
};
exports.register = async (req, res, next) => {
    try {
        const result = await studentService.register(
            req.body,
            req.language
        );

        return res.status(201).json({
            success: true,
            ...result
        });

    } catch (error) {
        next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const result = await studentService.login(
            req.body,
            req.language
        );

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        next(error);
    }
};


exports.deleteStudent = async (req, res, next) => {
    try {
        const result = await studentService.deleteStudent(
            req.params.email,
            // query params
            req.language
        );

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        next(error);
    }
};



