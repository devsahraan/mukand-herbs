const exp = require("express");
const router = exp.Router();
const userController = require("../Controllers/UserController");


router.post("/register" , userController.RegisterUser);
router.post("/login",userController.LoginUser);


module.exports = router; 