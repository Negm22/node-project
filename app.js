const express= require("express")
require("dotenv").config()
const morgan = require("morgan")
const helmet = require("helmet")
const cors = require("cors")
const expressSanitize = require("express-mongo-sanitize")
const expressLimit = require("express-rate-limit")
const ProductRouter = require("./routes/products")
const userRouter = require("./routes/user")
const authRouter = require("./routes/auth")
const globalError = require("./middlewares/globalError")
const authMiddleware = require("./middlewares/auth")
const restrictTo = require("./middlewares/restricTo")
const app = express()


app.use(express.json())
app.use(morgan("dev"))
// app.use(expressSanitize())
app.use(helmet())
app.use(cors({
     origin: [
      'http://localhost:4200',
      'https://angular-project-blush-nine.vercel.app'
   ],
}))
const limiter = expressLimit.rateLimit({
    windowMs : 10 * 60 *1000,
    limit : 100
})
app.use(limiter)

app.get("/",(req,res) => {
    res.status(200).json({
        success : true,
        message : "welcome to server"
    })
})


app.use("/auth",authRouter)
app.use("/products",ProductRouter)
app.use("/users",authMiddleware,restrictTo("admin"),userRouter)

app.use((req,res) => {
    res.status(404).json({
        success:false,
        message : "Page not found"
    })
})


app.use(globalError)


module.exports = app