const AppError = require("../utils/AppError");

const globalError = (err,req,res,next) => {
    // console.log(err);
    let error = err
    console.log(error);
    
    if(error.name == "TokenExpiredError") error = new AppError(401,`Token expired please log in`)
    if(error.name == "JsonWebTokenError") error = new AppError(400,`Invalid Token`)
    if(error.name == "CastError") error = new AppError(400,`not valid mongo Id ${error.value} It must be 24 char`)
    if(error.code === 11000) error = new AppError(400,`Duplicated key ${Object.keys(error.keyValue)[0]} and its value is ${Object.values(error.keyValue)[0]}`)
    if(error.name == "ValidationError") {
        const errors = Object.values(error.errors).map(err => err.message).join(", ").replaceAll("Path","")
        error = new AppError(400,errors)
    }

    res.status(error.statusCode || 500).json({
        success:false,
        message : error.message || "Internal Server Error",
        // stack : process.env.ENVIRONMENT == "development" ? err.stack : null
    })
}


module.exports = globalError



