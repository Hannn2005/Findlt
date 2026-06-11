import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
 sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
 },
  name: {
    type: String,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum:["lost","found","pending"],
    required:true,
    default: "lost"
  },
  isFound:{
    type:Boolean,
    default:false
  }
}, { timestamps: true });

export const Item = mongoose.model("Item", itemSchema);