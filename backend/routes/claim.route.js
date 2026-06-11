import express from "express"
import { deleteClaimData, getClaimData, makeClaim, updateClaimData } from "../controller/claim.controller.js"
import { middleware } from "../middleware/middleware.js"
import { upload } from "../utils/multer.js"

const router = express.Router()

router.get("/",middleware,getClaimData)
router.post("/:id",middleware,upload.single("image"),makeClaim)
router.put("/:id",middleware,updateClaimData)
router.delete("/:id",middleware,deleteClaimData)

export default router