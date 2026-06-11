import express from "express"
import { middleware } from "../middleware/middleware.js"
import { deleteContactMessage, deleteUser, getAllContactMessage, getAllUser } from "../controller/admin.controller.js"


const router = express.Router()


router.get("/user",middleware,getAllUser)
router.post("/user",middleware,deleteUser)


router.get("/contact",middleware,getAllContactMessage)
router.post("/contact",middleware,deleteContactMessage)

export default router