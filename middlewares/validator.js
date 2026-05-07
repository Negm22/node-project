const AppError = require("../utils/AppError")

const validator = schema => async (req,res,next) => {
    try {
        const checkSchema = await schema.validate(req.body,{abortEarly:false})
        if(checkSchema) next()
    } catch (error) {
        const err = error.errors.join(", ")
        next(new AppError(400,err))
    }
}

module.exports = validator