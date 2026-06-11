import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import cors from "cors"
import http from "http"
import { Server } from "socket.io"

import { connectDB } from "./db/connectDB.js"
import { CloudinaryConfig } from "./config/cloudinary.config.js"

import authRoutes from "./routes/auth.route.js"
import userRoutes from "./routes/user.route.js"
import itemRoutes from "./routes/item.route.js"
import messageRoutes from "./routes/message.route.js"
import claimRoutes from "./routes/claim.route.js"
import adminRoutes from "./routes/admin.route.js"

dotenv.config()


const app = express()
const server = http.createServer(app)

export const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
        credentials: true
    }
})

const PORT = process.env.PORT || 5000


app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}))

app.use("/api/auth", authRoutes)
app.use("/api/user", userRoutes)
app.use("/api/item", itemRoutes)
app.use("/api/message", messageRoutes)
app.use("/api/claim",claimRoutes)
app.use("/api/admin",adminRoutes)


io.on("connection",(socket)=>{
    socket.on("joinRoom",(data)=>{
        socket.join(data.room)
        console.log(`${data.username} has joined room ${data.room}`)
    })

    socket.on("send__message",(data)=>{
        socket.to(data.room).emit("received__message",data)
    })

    socket.on("disconnect",(data)=>{
        console.log("user disconnected")
    })
})




server.listen(PORT, () => {
    connectDB()
    CloudinaryConfig()

    console.log("Server running on port " + PORT)
})