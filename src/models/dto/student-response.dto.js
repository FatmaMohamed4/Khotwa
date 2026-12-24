class StudentResponseDTO {
    constructor(student) {
        this.id = student.id;
        this.name = student.name;
        this.email = student.email;
        this.phone = student.phone;
    }
}

module.exports = StudentResponseDTO;