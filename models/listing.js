const mongoose=require("mongoose");
const review = require("./reviews.js");

const Schema= mongoose.Schema;


const listingSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:String,
    image:{
        url:String,
        filename:String,
        
    },
    price:Number,
    location:String,
    country:String,
    review:[
    {
        type:Schema.Types.ObjectId,
        ref:"review"
    },
   ],
   owner:{
    type:Schema.Types.ObjectId,
    ref:"User",
   }
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    await review.deleteMany({_id:{$in:listing.review}});
});
const listing=mongoose.model("listing",listingSchema);

module.exports=listing;