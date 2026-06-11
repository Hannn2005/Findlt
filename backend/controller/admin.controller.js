import { Contact } from "../models/contact.model.js"
import { User } from "../models/user.model.js"



export const getAllUser = async(req,res)=>{
    try {
        const user = req.userId

        const admin = await User.findById(user.userId).select("email")

        if(admin.email != process.env.ADMIN_EMAIL){
            return res.status(401).json({message : "Unauthorized"})
        }

        const allUsers = await User.find().select("id email name")


        res.status(200).json(allUsers)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "error in getAllUser controller !"})
    }
}



export const deleteUser = async(req,res)=>{
    try {
        const user = req.userId
        const {id} = req.body
        const admin = await User.findById(user.userId).select("email")

        if(admin.email != process.env.ADMIN_EMAIL){
            return res.status(401).json({message : "Unauthorized"})
        }

        const deletedUser = await User.findByIdAndDelete(id)

        res.status(200).json(deletedUser)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "error in deleteUser controller !"})
    }
}


export const getAllContactMessage = async(req,res)=>{
    try {
        const user = req.userId

        const admin = await User.findById(user.userId).select("email")

        if(admin.email != process.env.ADMIN_EMAIL){
            return res.status(401).json({message : "Unauthorized"})
        }

        const allContactMessage = await Contact.find().select("_id sender subject body")


        res.status(200).json(allContactMessage)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "error in getAllContact controller !"})
    }
}


export const deleteContactMessage = async(req,res)=>{
    try {
        const user = req.userId
        const {id} = req.body

        const admin = await User.findById(user.userId).select("email")

        if(admin.email != process.env.ADMIN_EMAIL){
            return res.status(401).json({message : "Unauthorized"})
        }

        const deleted = await Contact.findByIdAndDelete(id)

        res.status(200).json({message:"contact message succesfully deleted"})
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message : "error in deleteContactMessage controller !"})
    }
}







