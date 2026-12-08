const userModel=require("../models/user.model");
const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const blacklistModel=require("../models/blacklist.model");

/**
 * @name registerUserController
 * @description register a new user, expects username,email,password
 * @access public
 */
async function registerUserController(req,res){
    const {username,email,password}=req.body;

    if(!username || !email || !password){
        return res.status(400).json({
            message:"Please provide username,email,password"
        })
    }

    const userAlreadyExists=await userModel.findOne({
        // $or expects an array. each object act as a condition. if any of it is true it returns result
        $or:[{username},{email}]
    })

    if(userAlreadyExists){
        return res.status(400).json({
            message:"User already exists"
        })
    }
    const hashedPasword=await bcrypt.hash(password,10);

    const user=await userModel.create({
        username,
        email,
        password:hashedPasword
    })

    const token=jwt.sign(
        {
            id:user._id,
            username:user.username
        },
        process.env.JWT_SECRET,
        {expiresIn:"1D"}
    )
    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production"
            ? "none"
            : "lax",
        maxAge: 24 * 60 * 60 * 1000
    });

    res.status(201).json({
        message:"user successfully created",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })


     
}

/**
 * @name loginUserController
 * @description login a user expects email and pasword in request body
 * @access public
 */
async function loginUserController(req,res){
    const {email, password}=req.body;

    const ifUserExists=await userModel.findOne({
        email
    })
    if(!ifUserExists){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const validPassword=await bcrypt.compare(password, ifUserExists.password)

    if(!validPassword){
        return res.status(400).json({
            message:"Invalid email or password"
        })
    }

    const token =jwt.sign(
        {id:ifUserExists._id, username: ifUserExists.username},
        process.env.JWT_SECRET,
        {expiresIn:"1D"}
    )

    res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production"
        ? "none"
        : "lax",
    maxAge: 24 * 60 * 60 * 1000
});

    res.status(200).json({
        message:"user loggedin successfully",
        user:{
            id:ifUserExists._id,
            username:ifUserExists.username,
            email:ifUserExists.email
        }

    })
}

/**
 * @name logoutUserController
 * @description remove token and add to blacklist
 * @access public
 */
async function logoutuserController(req,res){
    const token=req.cookies.token

    if(token){
        await blacklistModel.create({
            token
        })
    }
    res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production"
        ? "none"
        : "lax"
});

    return res.status(200).json({
        message:"user logged out successfully"
    })
}

/**
 * @name getmeController
 * @description gets the curretnt logged in use details
 * @access Private
 */
async function getmeController(req,res){
    const user=await userModel.findById(req.user.id)

    res.status(200).json({
        message:"user details fetched successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
module.exports={
    registerUserController,
    loginUserController,
    logoutuserController,
    getmeController
}