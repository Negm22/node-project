const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    name:{
        type : String ,
        required : true ,
        unique : true ,
        minLength : [3,"min char is 3"],
        maxLength : [30,"min char is 30"],
    },
    email : {
        type : String ,
        required : true ,
        unique : true ,
    },
    password : {
        type : String ,
        required : true ,
        minLength : [6,"min char is 6"],
    },
    isDeleted : {
        type:Boolean,
        default : false,
        select : false
    },
    confirmOTP : {
        type : String 
    },
    otpDate : {
        type : Date
    },
    isConfirmed : {
        type : Boolean ,
        default : false
    },
    role : {
        type : String ,
        enum : ["user","admin"],
        default : "user"
    },
    resetToken : String ,
    resetDate : Date
}, {
    timestamps : true ,
    versionKey : false
})


const User = mongoose.model("User",userSchema)

module.exports = User