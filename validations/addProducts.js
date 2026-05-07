const yup = require("yup")

const addProduct = yup.object({
    name : yup.string().required("name is required").min(3,"min char is 3").max(30,"max char is 30"),
    description : yup.string().required("description is required").min(3,"min char is 3"),
    category: yup.string().required("category is required"),
    image: yup.string().required("image is required").url("enter valid url"),
    price: yup.number().required("price is required").positive("must be positive value"),
})

module.exports = addProduct 