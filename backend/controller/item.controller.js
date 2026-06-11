import { Item } from "../models/item.model.js"
import { streamUpload } from "../utils/streamUpload.js"

export const postItem = async (req, res) => {
    try {
        const file = req.file
        const itemData = req.body
        const uId = req.userId

        if (!file) { return res.status(400).json({ message: "image did not exist" }) }

        const result = await streamUpload(file.buffer)

        if (!result) { return res.status(400).json({ message: "image upload filed" }) }

        const newItem = await Item.create({
            sender: uId.userId,
            name: itemData.name,
            image: result.secure_url,
            location: itemData.location,
            description: itemData.description,
            status: itemData.status,
        })

        res.status(200).json(newItem);

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in post controller" })
        console.log(error)
    }
}



export const getItem = async (req, res) => {
    try {
        const page = req.query.page || 1;
        const search = req.query.search || ""

        const skip = (page - 1) * 10    //pagination 

        const item = await Item.find({ name: { $regex: search, $options: "i" } })
            .skip(skip).limit(20)
            .select("name image location description status sender createdAt")
            .populate("sender", "name email _id")

        res.status(200).json(item)

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in getItem controller" })
    }
}

export const getItemDetail = async(req,res)=>{
    try {
        const itemId = req.params.id

        const item = await Item.findById(itemId)

        if(!item){return res.status(200).json({message : "error fetching item data"})}

        res.status(200).json(item)

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in getItemDetail controller" })
    }
}



export const deleteItem = async (req, res) => {
    try {
        const itemId = req.params.id

        const item = await Item.findByIdAndDelete(itemId)

        if (!item) { return res.status(400).json({ message: "item not found" }) }

        res.status(200).json({ message: "item deleted" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in deleteItem controller" })
    }
}

export const updateItem = async (req, res) => {
    try {
        const postId = req.params.id
        const file = req.file
        const itemData = req.body

        if (!file) { return res.status(400).json({ message: "image did not exist" }) }

        const result = await streamUpload(file.buffer)

        if (!result) { return res.status(400).json({ message: "image upload filed" }) }

        const updatedItem = await Item.findByIdAndUpdate(postId, {
            name: itemData.name,
            image: result.secure_url,
            location: itemData.location,
            description: itemData.description,
            status: itemData.status,
        })

        res.status(200).json(updatedItem);

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in updateItem controller" })
    }
}


