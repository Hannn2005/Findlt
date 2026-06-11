import jwt from "jsonwebtoken"
import { User } from "../models/user.model.js"

export const middleware = async (req, res, next) => {
  try {
    const token = req.cookies.token

    if (!token) {
      return res.status(401).json({ message: "No token provided" })
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if(!decoded){
        return res.status(401).json({ message: "Token not valid please login" })
    }

    req.userId = decoded
    next()
    
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" })
    }

    return res.status(403).json({ message: "Invalid token" })
  }
}