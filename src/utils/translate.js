const ar = require("../locales/ar.json");
const en = require("../locales/en.json");

const translate = (key, language = "en") => {
    const messages = language === "ar" ? ar : en;

    return messages[key] || en[key] || key;
};

module.exports = translate;