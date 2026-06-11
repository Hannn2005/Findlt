import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs";
import { User } from "../models/user.model.js";
import { generateTokenAndSetCookies } from "../utils/generateTokenAndSetCookies.js";


export const signup = async (req,res)=>{
    const {email,password,name} = req.body;
    try {

        if(!email.includes("@")){
            return res.status(400).json({message : "email not valid"})
        }

        if(password.length <= 6){
            return res.status(400).json({message : "password minimum 6 character"})
        }

        if(!email || !password || !name){
            return res.status(400).json({message : "All field required"})
        }

        const userAlreadyExist = await User.findOne({email})

        if(userAlreadyExist){
            return res.status(400).json({message : "User Already Exist"})
        }

        const hashedPassword = await bcrypt.hash(password,10)
       
        const user = new User({
                email,
                password : hashedPassword,
                name,
            }
        ) 

        await user.save()

        return res.status(201).json({
            success : true,
            message : "User Succesfully Created",
            user:{
                ...user._doc,
                password : undefined
            }
        })


    }catch (error){
        console.log(error)
        res.status(500).json({message : error})
    }
}

export const login = async (req,res)=>{
    try {
        const {email,password} = req.body
        
        if(!email || !password){return res.status(400).json({message : "all field required"})}

        const user = await User.findOne({email : email})

        if(!user){return res.status(400).json({message : "user invalid"})}

        const isValid = await bcrypt.compare(password,user.password)

        if(!isValid){return res.status(400).json({message : "email or password invalid"})}

        generateTokenAndSetCookies(res,user._id)

        res.status(200).json({message : "login success",email:user.email, name:user.name, isVerified:user.isVerified ,userId:user._id})
   }catch (error) {
    console.log(error)
    res.status(500).json({message:"error at login controller"})
   }
}

export const isVerified = async(req,res)=>{
  try {
    const {code} = req.body
    const data = req.userId
    const timeNow = Date.now()

    if(!code){return res.status(400).json({message:"all field required"})}

    const user = await User.findById(data.userId).select("verificationToken verificationTokenExpiresAt")
    
    if(user.verificationTokenExpiresAt < timeNow){
        return res.status(400).json({message:"code expired"})
    }

    if(user.verificationToken != code){
        return res.status(400).json({message:"code invalid"})
    }

    const userVerified  = await User.findByIdAndUpdate(data.userId,{isVerified:true},{new:true})
    
    res.status(200).json(userVerified)
  } catch (error) {
    res.status(500).json(error.message)
  }
}

export const logout = async (req,res)=>{
   try {
    res.clearCookie("token").json({message : "logout success"})
   } catch (error) {
    console.log(error)
    res.status(500).json({message : error})
   }
}

export const isAuth = async(req,res)=>{
    try {
        const user = req.userId

        const userEmail = await User.findById(user.userId).select("email isVerified")

        res.status(200).json({
            success:true,
            email: userEmail.email,
            role: userEmail.email == process.env.ADMIN_EMAIL ? ("admin") : ("user"),
            isVerified:userEmail.isVerified       
        })
        
    } catch (error) {
        res.status(500).json({message:"error in isAuth controller"})
    }    
}


export const isForget = async(req,res)=>{
    try {
        const {email,vCode} = req.body

        if(!email){return res.status(400).json({message : "email must exist"})}

        const user = await User.findOneAndUpdate({email:email},{verificationToken : vCode},{new:true})     
        
        if(!user){return res.status(400).json({message : "email didnt exist"})}

        res.status(201).json({message:"Verification Code Sent"})

    } catch (error) {
        res.status(500).json({message:"error in forget controller"})
    }
}


export const emailRecover = async(req,res)=>{
    try {
        const { email, vCode } = req.body
        
        if(!email){
            return res.status(400).json({message : "email must exist"})
        }

        const user = await User.findOne({email}).select("verificationToken")

       
        if(user.verificationToken != vCode){
            return res.status(400).json({message : "code invalid or expired"})
        }

        const token = jwt.sign(
            {userId : user._id},
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        )

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 1000 * 60 * 60
        })

        res.status(200).json({message : "email recovered, please change your password immediately",email : email})

    } catch (error) {
        console.error(error)
        res.status(500).json({message:"error in emailRecover controller"})
    }
}