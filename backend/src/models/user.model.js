const mongoose =require("mongoose");

const userSchema=mongoose.Schema({
    username:{
        type:String,
        unique:[true,"Username Already Taken"],
        required:true,
    },
    email:{
        type:String,
        unique:[true,"Account already exists with this email"],
        required:true,
    },
    password:{
        type:String,
        required:true,
    }

})

const userModel=mongoose.model("users", userSchema);
module.exports=userModel;