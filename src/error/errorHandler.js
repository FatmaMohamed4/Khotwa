// // const logger = require("../src/logger/logger.js");

// module.exports = (err, req, res, next) => {
//     const operational = err.isOperational;

//     // logger.error(err.message, {
//     //     statusCode: err.statusCode,
//     //     stack: err.stack,
//     //     operational: operational,
//     //     body: req.body,
//     //     correlationId: req.correlationId
//     // })

//     if(operational){
//         return res.status(err.statusCode).json({
//             error: err.message,
//         })
//     }
//     return res.status(500).json({
//         error: 'Something went wrong',
//     })
// }
const translate = require("../utils/translate.js");

module.exports = (err, req, res, next) => {
    console.error(err);

    const statusCode = err.statusCode || 500;

    const message = translate(
        err.code || "SERVER_ERROR",
        req.language
    );

    res.status(statusCode).json({
        message
    });
};