const bcrypt = require('bcrypt');

exports.hashPassword = async (password) => {
    return await bcrypt.hash(password, 10);
};

exports.comparePassword = (password, hashed) => {
    return bcrypt.compare(password, hashed);
}