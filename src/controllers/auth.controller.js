import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function registerController(req,res) {
    const {username,email,bio,password}=req.body;
    
    const isUserAlreadyExist=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isUserAlreadyExist){
        res.status(409).json({
            message:"Invalid Credential."
        })
    }

    const hash = await bcrypt.hash(password,10)

    const user = await userModel.create({
        username,email,bio,password:hash
    });

    const token=jwt.sign({
        id:user._id,
        username:user.username,
    },process.env.JWT_SECRET,{expiresIn:'2d'});

    res.cookie('token',token);

    res.status(201).json({
        message:"User registered successfully.",
        user:{
            id:user._id,
            username:user.username,
            email:user.email,
            bio:user.bio,
        }
    })
        

}

export async function loginController(req, res) {
     const {email,username,password}=req.body

    const user=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    }).select("+password")

    if(!user){
        return res.status(401).json({
            message:"username not found."
        })
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(401).json({
            message:"invalid password."
        })
    }

    const token=jwt.sign({id:user._id,
        username:user.username
    },
    process.env.JWT_SECRET,
    {expiresIn:"3d"}
    )

    res.cookie("token",token)

    return res.status(200).json({
        message:"User logged in successfully.",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
