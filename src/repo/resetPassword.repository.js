const pool = require("../config/database.js");

exports.saveResetOTP = async (id, otpHash, expiresAt) => {
    const result = await pool.query(
        `UPDATE public.students
         SET reset_otp_hash = $1,
             reset_otp_expires_at = $2,
             reset_otp_attempts = 0,
             reset_token_hash = NULL,
             reset_token_expires_at = NULL
         WHERE id = $3
         RETURNING id`,
        [otpHash, expiresAt, id]
    );

    return result.rows[0];
};


exports.incrementOTPAttempts = async (id) => {
    await pool.query(
        `UPDATE public.students
         SET reset_otp_attempts = reset_otp_attempts + 1
         WHERE id = $1`,
        [id]
    );
};


exports.saveResetToken = async (id, tokenHash, expiresAt) => {
    const result = await pool.query(
        `UPDATE public.students
         SET reset_token_hash = $1,
             reset_token_expires_at = $2,
             reset_otp_hash = NULL,
             reset_otp_expires_at = NULL
         WHERE id = $3
         RETURNING id`,
        [tokenHash, expiresAt, id]
    );

    return result.rows[0];
};

exports.updatePassword = async (id, tokenHash, hashedPassword) => {
    const result = await pool.query(
        `UPDATE public.students
         SET password = $1,
             reset_otp_hash = NULL,
             reset_otp_expires_at = NULL,
             reset_otp_attempts = 0,
             reset_token_hash = NULL,
             reset_token_expires_at = NULL,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $2
         AND reset_token_hash = $3
         AND reset_token_expires_at > NOW()
         RETURNING id`,
        [hashedPassword, id, tokenHash]
    );

    return result.rows[0] || null;
};


exports.clearResetOTP = async (id) => {
    await pool.query(
        `UPDATE public.students
         SET reset_otp_hash = NULL,
             reset_otp_expires_at = NULL,
             reset_otp_attempts = 0
         WHERE id = $1`,
        [id]
    );
};


exports.findByResetToken = async (tokenHash) => {
    const result = await pool.query(
        `SELECT id
         FROM public.students
         WHERE reset_token_hash = $1
         AND reset_token_expires_at > NOW()`,
        [tokenHash]
    );

    return result.rows[0] || null;
};
