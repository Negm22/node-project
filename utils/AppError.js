class AppError extends Error {
    constructor(status,message) {
        super(message)
        this.statusCode = status
        this.isOperational = true // error ---> syntax not valid input from user
    }
}

module.exports = AppError 