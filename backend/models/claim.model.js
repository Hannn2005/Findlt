import mongoose from "mongoose";


const claimSchema = new mongoose.Schema({
    item_id:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Item",
        required:true
    },
    claimer:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    status:{
        type:String,
        enum:["approved","rejected","pending"],
        default:"pending",
        required:true
    },
    founder:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    image:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true
    }

},{timestamps:true})


export const Claim = mongoose.model("Claim",claimSchema)