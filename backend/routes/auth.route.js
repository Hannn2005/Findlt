import express from "express"
import {signup,login,logout, isVerified, isAuth, isForget, emailRecover} from "../controller/auth.controller.js"
import { middleware } from "../middleware/middleware.js"
import { verification } from "../utils/setVerificationCode.js"

const router = express.Router()

router.get("/",middleware,isAuth)
router.post("/signup",signup)
router.post("/login",login)
router.get("/logout",logout)
router.post("/verification",middleware,isVerified)
router.post("/sendcode",middleware,verification)
router.put("/forget",isForget)
router.post("/recover",emailRecover)

export default router