import { User } from "../models/user.model.js"
import { Item } from "../models/item.model.js"
import bcrypt from "bcryptjs"
import mongoose from "mongoose"
import { Contact } from "../models/contact.model.js"

export const getInfo = async (req, res) => {
    try {
        const id = req.userId || req.cookies.token

        const user = await User.findById(id.userId).select("name email")

        res.status(200).json({
            email: user.email,
            name: user.name
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error from message controller" })
    }
}


export const updateUserName = async (req, res) => {
    try {
        const uId = req.userId
        const { name, password } = req.body

        const user = await User.findByIdAndUpdate(uId.userId, { name: name })

        res.status(200).json({ message: "username updated", user })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in update user controller" })
    }
}


export const updateUserPassword = async (req, res) => {
    try {
        const uId = req.userId
        const { password } = req.body

        if(!password){
            return res.status(400).json({message:"all field required"})
        }

        if (password.length <= 6) {
            return res.status(400).json({ message: "password at least 6 character !" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const user = await User.findByIdAndUpdate(uId.userId, { password: hashedPassword })

        res.status(200).json({ message: "password updated", user })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in update user controller" })
    }
}


export const getUserReport = async (req, res) => {
    try {
        const id = req.userId
        const items = await Item.find({ sender: id.userId })
        console.log(items)
        res.status(200).json(items)

    } catch (error) {
        res.status(500).json({ message: "error in get user report controller" })
    }
}



export const postContactMessage = async (req,res)=>{
    try {
        const user  = req.userId;
        const {subject,body} = req.body;

        const u = await User.findById(user.userId).select("email")


        const newContactMessage = new Contact({
            sender: u.email,
            subject:subject,
            body:body
        })

        await newContactMessage.save()

        res.status(201).json(newContactMessage)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "postContactMessage controller error"})
    }
}
