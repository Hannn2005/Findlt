import express from "express"
import { createMessage, getMessage } from "../controller/message.controller.js"
import { middleware } from "../middleware/middleware.js"

const router = express.Router()

router.get("/:id",middleware,getMessage)
router.post("/:id",middleware,createMessage)


export default router