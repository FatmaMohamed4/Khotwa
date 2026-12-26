const express = require("express");
const { deleteStudent,getAllStudents, getStudentById, register, login } = require("../controller/student.controller.js");
const router = express.Router();


router.get("/all", getAllStudents);
router.get("/:id", getStudentById)
router.post('/register',register)
router.post("/login", login);
router.delete("/:email", deleteStudent);
module.exports = router;