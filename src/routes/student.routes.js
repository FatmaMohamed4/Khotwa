const express = require("express");
const { getAllStudents, getStudentById, register } = require("../controller/student.controller.js");
const router = express.Router();


router.get("/all", getAllStudents);
router.get("/:id", getStudentById)
router.post('/register',register)


module.exports = router;