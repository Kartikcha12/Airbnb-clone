const listing=require("../models/listing")


module.exports.index=async (req,res)=>{
     let data= await listing.find({});
     res.render("home.ejs",{data})
 };

 module.exports.newRoute=(req,res)=>{
    res.render("create.ejs");
 }

 module.exports.showListing=async (req,res)=>{
    let {id}=req.params;
    let data= await listing.findById(id)
    .populate({path:"review",
        populate:{
            path:"author",
        }
    })
    .populate("owner");
    if(!data){
        req.flash("error","Listing you requested for does not exist!");
       return res.redirect("/listing");
    }
     console.log(data);
     res.render("show.ejs",{data});

 }

 module.exports.createListing=async(req,res,next)=>
{
    const {title,description,image,price,location,country}=req.body;
    if(!req.body){
         throw new error("send valid data for listing ");
    }
    let url=req.file.path;
    let filename=req.file.filename;
    const list= await new listing({title:title,description:description,image:image,price:price,location:location,country:country});
    list.owner=req.user._id;
    list.image={url,filename};
     await list.save();
     req.flash("success","New listing Created!");
     res.redirect("/listing")
}

module.exports.editRoute=async(req,res)=>{
    let {id}=req.params;
    let data=await listing.findById(id);
    if(!data){
        req.flash("error","Listing you requested for does not exist!");
       return res.redirect("/listing");
    }
    res.render("edit.ejs",{data});
}

module.exports.updateRoute= async(req,res)=>
{
     let {id}=req.params;
     
      let {title,description,image,price,location,country}=req.body;
     let data=await listing.findByIdAndUpdate(id,{title:title,description:description,image:image,price:price,location:location,country:country},{runValidators:true})
     if(typeof req.file !=="undefined"){
     let url=req.file.path;
    let filename=req.file.filename;
    data.image={url,filename};
    await data.save();
     }
     req.flash("success","listing edit!");
     res.redirect(`/listing/${id}`);
    
}


module.exports.deleteRoute=async(req,res)=>
{
    let {id}=req.params;
    await listing.findByIdAndDelete(id);
    req.flash("success","listing Deleted!");
    res.redirect("/listing");
}

