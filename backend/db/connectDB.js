import mongoose from "mongoose";


export const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_LOCAL)
        console.log("Database connected successfully")
    } catch (error) {
        console.log("error connecting to mongoDB ",error)
    }
}
