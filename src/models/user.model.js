import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:[true,"username is required"],
        unique:[true,"username is already exist."],
        trim:true,
    },
    email:{
        type:String,
        required:[true,"email is required."],
        unique:[true,"email is already exist."],
        trim:true,
    },
    bio:String,
    password:{
        type:String,
        required:[true,"Password is required."],
        minlength:6,
        select:false,
    }
})

const userModel=mongoose.model("users",userSchema)

export default userModel