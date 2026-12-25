module.exports = (req, res, next) => {
    const language = req.headers["accept-language"];

    req.language = language?.startsWith("ar")
        ? "ar"
        : "en";

    next();
};
