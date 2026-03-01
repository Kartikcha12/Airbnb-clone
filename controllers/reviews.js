
const listing=require("../models/listing");
const review=require("../models/reviews");


module.exports.createReview= async(req,res)=>{

   let listings = await listing.findById(req.params.id);
  let newReview=new review(req.body.review);
  newReview.author=req.user._id;
  listings.review.push(newReview);

    await newReview.save();
    await listings.save();
  req.flash("success","New review Created!");
    res.redirect(`/listing/${listings._id}`);
}

module.exports.deleteRoute=async(req,res)=>{
  let {id,reviewId}=req.params;

  await listing.findByIdAndUpdate(id,{$pull:{review:reviewId}})
 await review.findByIdAndDelete(reviewId);
req.flash("success","Review deleted!");
 res.redirect(`/listing/${id}`);
}