import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    sender:{
        type:String,
        required : true
    },
    subject:{
        type:String,
        required:true
    },
    body:{
        type:String,
        required:true
    }
},{timestamps:true})


export const Contact = mongoose.model("Contact",contactSchema)