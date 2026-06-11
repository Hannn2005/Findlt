import { Claim } from "../models/claim.model.js"
import { Item } from "../models/item.model.js"
import { streamUpload } from "../utils/streamUpload.js"


export const makeClaim = async (req, res) => {
    try {
        const file = req.file
        const user = req.userId
        const data = req.body
        const item_id = req.params.id

        if (!file || !data.description) { return res.status(400).json({ message: "All field required" }) }

        const result = await streamUpload(file.buffer)

        if (!result) { return res.status(400).json({ message: "Image Upload Failed" }) }

        const founderId = await Item.findById(item_id).populate("sender").select("_id")

        if (!founderId) { return res.status(400).json({ message: "senderId required!" }) }

        const newClaim = await Claim.create({
            item_id: item_id,
            claimer: user.userId,
            image: result.secure_url,
            description: data.description,
            founder: founderId.sender._id,
            status: "pending"
        })

        res.status(200).json(newClaim)

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in makeClaim controller" })
    }
}

export const getClaimData = async (req, res) => {
    try {
        const user = req.userId 

        const data = await Claim.find({
            $or: [
                { claimer: user.userId },
                { founder: user.userId }
            ]
        }).populate("item_id");



        res.status(200).json(data)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in getClaimData controller" })
    }
}

export const updateClaimData = async(req,res)=>{
    try {
        const id = req.params.id

        const {status} = req.body

        if(!status){return res.status(400).json({message : "all field must exist"})}

        const itemUpdated = await Claim.findByIdAndUpdate(id,{status:status})

        res.status(200).json(itemUpdated)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in getClaimData controller" })
    }
}


export const deleteClaimData = async (req,res)=>{
    try {
        const id = req.params.id

        const deletedData = await Claim.findByIdAndDelete(id)
    
        if(!res){return res.status(200).json({message : "error deleting claim data"})}

        res.status(200).json({message:"claim data succesfully deleted"})

    } catch (error) {
        res.status(500).json({message:"error in deleteClaimData controller"})
    }
}
