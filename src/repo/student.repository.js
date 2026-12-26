const pool = require("../config/database.js");

exports.findAll = async () => {
    const result = await pool.query(
        "SELECT * FROM public.students ORDER BY id"
    );

    return result.rows;
};

exports.findById = async (id) => {
    const result = await pool.query(
        "SELECT * FROM students WHERE id = $1",
        [id]
    );

    return result.rows[0];
};

exports.delete = async (id) => {
    const result = await pool.query(
        `DELETE FROM public.students
         WHERE id = $1
         RETURNING *`,
        [id]
    );

    return result.rows[0];
}


exports.create = async (email, phone, name, hashedPassword) => {
    const result = await pool.query(
        `INSERT INTO public.students
        (email, phone, name, password)
        VALUES ($1, $2, $3, $4)
        RETURNING *`,
        [email, phone, name, hashedPassword]
    );

    return result.rows[0];
};
exports.findByEmail = async (email) => {
    const result = await pool.query(
        `SELECT * FROM students WHERE email = $1`,
        [email]
    );

    return result.rows[0] || null;
};

exports.findByEmailOrPhone = async (identifier) => {
    const result = await pool.query(
        `SELECT * FROM public.students
         WHERE email = $1 OR phone = $1
         LIMIT 1`,
        [identifier]
    );

    return result.rows[0] || null;
};

exports.findByPhone = async (phone) => {
    const result = await pool.query(
        "SELECT * FROM students WHERE phone = $1 LIMIT 1",
        [phone]
    );

    return result.rows[0];
};


exports.deleteByEmail = async (email) => {
    const result = await pool.query(
        "DELETE FROM students WHERE email = $1 RETURNING id",
        [email]
    );

    return result.rows[0];
};