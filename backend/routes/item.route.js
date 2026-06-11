import express from "express"
import { upload } from "../utils/multer.js"
import { deleteItem, getItem, getItemDetail, postItem, updateItem } from "../controller/item.controller.js"
import { middleware } from "../middleware/middleware.js"

const router = express.Router()

router.get("/",getItem)
router.get("/:id",getItemDetail)
router.post("/user/report",middleware)
router.post("/report",middleware,upload.single("image"),postItem)
router.delete("/:id",middleware,deleteItem)
router.put("/:id",middleware,upload.single("image"),updateItem)


export default router