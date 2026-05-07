const { getAllUser, createUser, getOneUsers, updateUser, deleteUser, softDeleteUser } = require("../controllers/user")
const authMiddleware = require("../middlewares/auth")
const restrictTo = require("../middlewares/restricTo")
// const validator = require("../middlewares/validator")
// const addUser = require("../validations/addUsers")
const router = require("express").Router()


router.route("/").get(getAllUser).post(createUser)

router.route("/soft-delete/:id").patch(softDeleteUser)
router.route("/:id").get(getOneUsers).patch(updateUser).delete(deleteUser)


module.exports = router