const express=require("express");
const router=express.Router();
const asyncWrap=require("../util/wrapAsync.js");
const passport = require("passport");
const User=require("../models/user.js");
const { saveRedirectUrl } = require("../middleware.js");
const userController=require("../controllers/user.js")
router.get("/signup",userController.signupRoute)


router.post("/signup",asyncWrap(userController.signUp ))


router.get("/login",userController.loginRoute)

router.post("/login",saveRedirectUrl,passport.authenticate("local",{
    failureRedirect:"/login",
    failureFlash:true,}),userController.redirect)


router.get("/logout",userController.logout)
module.exports=router;