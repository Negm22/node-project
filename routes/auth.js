const { signUp, confirmOtp, login, forgetPassword, resetPassword } = require("../controllers/auth")
const router = require("express").Router()



router.route("/signup").post(signUp)
router.route("/login").post(login)
router.route("/confirm-email").post(confirmOtp)
router.route("/forget-password").post(forgetPassword)
router.route("/reset-password/:token").post(resetPassword)


module.exports = router