const express=require("express");
const router=express.Router({mergeParams:true});
const listing=require("../models/listing.js");
const asyncWrap=require("../util/wrapAsync.js");
const expressError = require("../util/error.js");

const review=require("../models/reviews.js")
const { reviewSchema}=require("../schema.js");
const { isLoggedIn, isReviewAuthor } = require("../middleware.js");
const reviewController=require("../controllers/reviews.js")


const validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=>el.message).join(",");
        throw new expressError(404,errMsg);
        
    }else{
        next();
    }
};

//review route
router.post("/",isLoggedIn,validateReview, asyncWrap(reviewController.createReview));

// delete review route

router.delete("/:reviewId",isLoggedIn,isReviewAuthor,asyncWrap(reviewController.deleteRoute ))

module.exports=router;