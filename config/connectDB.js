const  mongoose  = require("mongoose")
const  chalk  = require("chalk")

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.DATABASE_URL)
        console.log(chalk.bgBlue(`Database is connected successfully at ${conn.connection.name} ✅`));
        
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

module.exports = connectDB