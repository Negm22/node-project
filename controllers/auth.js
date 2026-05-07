const crypto = require("crypto")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const {promisify} = require("util")
const {customAlphabet} = require("nanoid")
const User = require("../models/user")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")
const sendEmail = require("../utils/sendEmail")

const jwtSign = promisify(jwt.sign)

exports.signUp = catchAsync(async (req,res,next) => {
    const {email,password} = req.body
    // check account
    const findUser = await User.findOne({email})
    if(findUser) return next(new AppError(400,"This email is already used"))
    // hash password 
    const hashPassword = await bcrypt.hash(password,+process.env.SALT_ROUNDS)
    // send OTP
    const OTP = customAlphabet("0123456789",6)()
    const confirmOTP = await bcrypt.hash(OTP,+process.env.SALT_ROUNDS)
    const otpDate = Date.now() + 10 * 60 * 1000
    const user = await User.create({...req.body,password:hashPassword,confirmOTP,otpDate})
    await sendEmail(email,"Confirm Email","",`<h1>The opt is ${OTP}</h1>`)
    res.status(200).json({
        success :true ,
        data : user
    })
})


exports.confirmOtp = catchAsync(async (req,res,next) => {
    const {email,confirmOTP} = req.body 
    // if email exist 
    const findUser = await User.findOne({email})
    if(!findUser) return next(new AppError(404,"This email is not found"))
    //check is Email active 
    if(findUser.isConfirmed) return next(new AppError(400,"This email is already active"))
    // check otp 
    const check = await bcrypt.compare(confirmOTP,findUser.confirmOTP)
    if(!confirmOTP || !check || findUser.otpDate < Date.now()) return next(new AppError(400,"Invalid OTP or expired"))
    findUser.isConfirmed = true 
    findUser.confirmOTP = null 
    findUser.otpDate = null 
    await findUser.save()
    res.status(200).json({
        success :true ,
        message : "email is confirmed"
    })
})


exports.login =  catchAsync(async (req,res,next) => {
    const {email,password} = req.body 
    const findUser = await User.findOne({email})
    if(!findUser) return next(new AppError(400,"Invalid Credential"))
    if(!findUser.isConfirmed) return next(new AppError(400,"This email isn't active please confirm"))
    const check = await bcrypt.compare(password,findUser.password)
    if(!check) return next(new AppError(400,"Invalid Credential"))
    const token = await jwtSign({id:findUser._id},process.env.SECRET_KEY,{expiresIn:"7d"})
    res.status(200).json({token})
})


exports.forgetPassword = catchAsync(async(req,res,next) => {
    const {email} = req.body
    const findUser = await User.findOne({email})
    if(!findUser) return next(new AppError(404,"this user is not found"))
    const resetToken = await crypto.randomBytes(32).toString("hex")
    findUser.resetToken = resetToken
    findUser.resetDate = Date.now() + 10 * 60 * 1000
    await findUser.save()
    const link = `http://localhost:5000/auth/reset-password/${resetToken}`
    await sendEmail(email,"Reset Password","",`<h3>${link}</h3>`)

    res.status(200).json({success:true,message:"Reset Link sent to email"})
})

exports.resetPassword = catchAsync(async(req,res,next) => {
    const {token} = req.params 
    const {password} = req.body
    const findUser = await User.findOne({resetToken:token,resetDate:{$gt: Date.now()}})
    if(!findUser) return next(new AppError(400,'The link is expired'))
    if(password.length < 6) return next(new AppError(400,'please send valid password'))
    const hashPassword = await bcrypt.hash(password,+process.env.SALT_ROUNDS)
    findUser.password = hashPassword 
    findUser.resetToken = null 
    findUser.resetDate = null 
    await findUser.save()
    res.status(200).json({
        success:true ,
        message : 'password reset successfully'
    })
})