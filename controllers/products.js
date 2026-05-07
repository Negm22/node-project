const Product = require("../models/product")
const ApiFeature = require("../utils/ApiFeatures")
const AppError = require("../utils/AppError")
const catchAsync = require("../utils/catchAsync")


exports.getAllProduct = catchAsync(async (req,res,next) => {
    const features = new ApiFeature(Product.find({isDeleted:false}),req.query).filter().fields().sort().search().pagination()
    const products = await features.query
    const productCount = await Product.countDocuments({isDeleted:false,...features.filterObj})
    // console.log(req.query);
    
    res.status(200).json({
        success:true,
        results:products.length,
        productCount,
        limit : +features.limit,
        pages : Math.ceil(productCount/features.limit),
        data : products
    })
})

exports.getOneProducts = catchAsync(async (req,res,next) => {
    const product = await Product.findOne({_id:req.params.id,isDeleted:false})
    if(!product) return next(new AppError(404,`Product not found with this id ${req.params.id}`))
    res.status(200).json({
        success:true,
        data:product
    })
})

exports.createProduct = catchAsync( async (req,res,next) => {
    const product = await Product.create(req.body)
    res.status(201).json({
        success:true ,
        message : "product created Successfully",
        data : product
    })
})

exports.updateProduct = catchAsync( async (req,res,next) => {
    const product = await Product.findOneAndUpdate({_id:req.params.id,isDeleted:false},{...req.body,updatedAt: new Date()},{runValidators:true,returnDocument:"after"})
    if(!product) return next(new AppError(404,`Product not found with this id ${req.params.id}`))
    res.status(200).json({
        success:true,
        message : "product updated successfully",
        data:product
    })
})

exports.softDeleteProduct = catchAsync(async (req,res,next) => {
    const product = await Product.findOneAndUpdate({_id:req.params.id,isDeleted:false},{isDeleted:true,updatedAt: new Date()})
    if(!product) return next(new AppError(404,`Product not found with this id ${req.params.id}`))
    res.status(204).send()
})

exports.deleteProduct = catchAsync(async (req,res,next) => {
    const product = await Product.findOneAndDelete({_id:req.params.id,isDeleted:false})
    if(!product) return next(new AppError(404,`Product not found with this id ${req.params.id}`))
    res.status(200).json({
        success:true,
        message : "product deleted successfully",
        data:product
    })
})