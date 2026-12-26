const ar = require("../locales/ar.json");
const en = require("../locales/en.json");

const translate = (key, language = "en") => {
    const messages = language === "ar" ? ar : en;

    const result = key.split(".").reduce(
        (obj, part) => obj?.[part],
        messages
    );

    return result || key;
};

module.exports = translate;