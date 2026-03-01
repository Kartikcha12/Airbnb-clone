const initData=require("./data.js")
const listing=require("../models/listing.js")

const mongoose=require("mongoose");
main().then(()=>{
    console.log("connection succesfully");
})
.catch((err)=>{
    console.log(err);
})

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wonderlust");
}

const initDb = async ()=>{
await listing.deleteMany({});
initData.data= initData.data.map((obj)=>({ ...obj, owner:"68fb2e2585257dad6a12892c"}))
await listing.insertMany(initData.data);
console.log("data was initialized");
}

initDb();

