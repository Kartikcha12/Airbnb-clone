const express=require("express");
const router=express.Router();
const listing=require("../models/listing.js");
const asyncWrap=require("../util/wrapAsync.js");
  
const expressError = require("../util/error.js");
const { reviewSchema}=require("../schema.js");
const{isLoggedIn, isOwner}=require("../middleware.js");
const listingController=require("../controllers/listing.js")
const multer=require('multer');
const {storage}=require("../cloudConfig.js")
const upload=multer({storage});

const validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message.join(","));
        throw new expressError(404,errMsg);
        
    }else{
        next();
    }
};

// index route
router.get("/", asyncWrap(listingController.index));
 
//new route
  router.get("/one",isLoggedIn, listingController.newRoute)

//show route
 router.get("/:id",asyncWrap(listingController.showListing ))

// create route
router.post("/",isLoggedIn,upload.single("image"), asyncWrap (listingController.createListing))

// edit route
router.get("/:id/edit",isLoggedIn,isOwner, asyncWrap( listingController.editRoute))

//update route
router.put("/:id", isLoggedIn,isOwner,upload.single("image"),asyncWrap( listingController.updateRoute))

// delete route
router.delete("/:id",isLoggedIn,isOwner,asyncWrap(listingController.deleteRoute)
)

module.exports=router;