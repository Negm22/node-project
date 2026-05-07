const { getAllProduct, createProduct, getOneProducts, updateProduct, deleteProduct, softDeleteProduct } = require("../controllers/products")
const UploadToCloudinary = require("../middlewares/cloudinary")
const upload = require("../middlewares/multer")
const validator = require("../middlewares/validator")
const addProduct = require("../validations/addProducts")
const router = require("express").Router()


router.route("/").get(getAllProduct).post(validator(addProduct),createProduct)

router.route("/soft-delete/:id").patch(softDeleteProduct)
router.route("/upload").post(upload.single("product"),async(req,res) => {
    console.log(req.file);
    if(!req.file) return next(new AppError(400,"you must upload image"))

    const result = await UploadToCloudinary(req.file.buffer)
    res.status(200).json({result})
})
router.route("/:id").get(getOneProducts).patch(updateProduct).delete(deleteProduct)


module.exports = router