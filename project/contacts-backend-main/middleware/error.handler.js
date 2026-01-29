const constants = require('../constants/errors.constant')
function errorHandler(err, req, res, next) {
    const statusCode = res.statusCode ? res.statusCode : 500;

    switch (statusCode) {
        case constants.VALIDATION_ERROR:
            res.json({ title: "Validation Failed", message: err.message, errStack: err.stack })
            break;
        case constants.UNOUTHORIZED:
            res.json({ title: "unorthorised", message: err.message, errStack: err.stack })
            break;
        case constants.FORBIDDEN:
            res.json({ title: "forbidden", message: err.message, errStack: err.stack })
            break; 
        case constants.NOT_FOUND:
            res.json({ title: "Not Found", message: err.message, errStack: err.stack })
            break;
        case constants.SERVER_ERROR:
            res.json({ title: "Server Found", message: err.message, errStack: err.stack })
                break;
        default:
            console.log("No error all good")
            next();
            break;
    }
}

module.exports = errorHandler