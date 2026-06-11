import express from "express"
import { middleware } from "../middleware/middleware.js"
import { getInfo, getUserReport, postContactMessage, updateUserName, updateUserPassword } from "../controller/user.controller.js"

const router = express.Router()

router.get("/dashboard",middleware,getInfo)
router.get("/report",middleware,getUserReport)
router.put("/update/username",middleware,updateUserName)
router.put("/update/password",middleware,updateUserPassword)
router.post("/contact",middleware,postContactMessage)

export default router