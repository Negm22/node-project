const  mongoose  = require("mongoose");


const productSchema = new mongoose.Schema({
    name : {
        type : String ,
        required :true ,
        unique : true
    },
    description : {
        type : String ,
        required :true ,
    },
    category : {
        type : String ,
        required :true ,
        enum : ["clothes","sports","electronics"]
    },
    image : {
        type : String ,
    },
    price : {
        type : Number ,
        required :true ,
    },
    isDeleted : {
        type : Boolean ,
        default : false ,
        select : false
    }
} ,{
    timestamps : true ,
    versionKey : false
}
)

const Product = mongoose.model("Product",productSchema)

module.exports = Product