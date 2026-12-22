class StudentResponseDTO {
    constructor(student) {
        this.id = student.id;
        this.name = student.name;
        this.email = student.email;
        this.phone = student.phonenumber;
    }
}

module.exports = StudentResponseDTO;