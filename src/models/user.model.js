class Student {
    constructor({
        id,
        name,
        phone,
        email,
        password,
        created_at,
        updated_at
    }) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.password = password;
        this.createdAt = created_at;
        this.updatedAt = updated_at;
    }
}

module.exports = Student;