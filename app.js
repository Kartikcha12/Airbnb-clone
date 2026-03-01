if(process.env.NODE_ENV!="production"){
    require("dotenv").config();
}


const express=require("express");
const app=express();
app.set("view engine","ejs");
const path=require("path");
const methodoverride=require("method-override");
app.use(methodoverride("_method"));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static("public"));
app.set("views",path.join(__dirname,"/views"));
app.use(express.static(path.join(__dirname,"public")));
const ejsMate=require("ejs-mate");
app.engine("ejs",ejsMate);
const mongoose=require("mongoose");
const error=require("./util/error.js");
const listings=require("./routes/listing.js");
const reviews=require("./routes/review.js");
const user=require("./routes/user.js");
const session=require("express-session");
const cookieParser=require("cookie-parser");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");
app.use(cookieParser());

const multer=require('multer')
const upload=multer({dest:'uploads/'})

main().then(()=>{
    console.log("connection succesfully");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust");
}

const sessionOptions={
secret:process.env.SECRET,
resave:false,
saveUninitialized:true,
cookie:{
    exprires:Date.now()+7*24*60*60*1000,
    maxAge:7*24*60*60*1000,
    httpOnly:true,
}
};

app.use(session(sessionOptions));
const flash=require("connect-flash");
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.currUser=req.user;
    next();
})

app.use("/listing",listings);
app.use("/listing/:id/review",reviews)
app.use("/",user);

app.all("*",(req,res,next)=>{
    next(new error(404,"page not found!"));
});

app.use((err,req,res,next)=>{
   let{status,message}=err;
   res.render("error.ejs",{message});
})

let port=8080;
app.listen(port,()=>{
    console.log("app is listening");
}) 