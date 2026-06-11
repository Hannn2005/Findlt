import { Message } from "../models/message.model.js"


export const getMessage = async (req, res) => {
    try {
        const room_id = req.params.id

        const message = await Message.find({ room_id: room_id }).populate("sender")

        const messageData = message.map((e) => ({
            _id: e._id,
            room_id: e.room_id,
            sender: {
                id:e.sender._id,
                email:e.sender.email,
                name:e.sender.name,
            },
            text:e.text,
            createdAt:e.createdAt
        }))

        res.status(200).json(messageData)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in getMessage contoller" })
    }
}


export const createMessage = async (req, res) => {
    try {
        const user = req.userId
        const room_id = req.params.id
        const { text } = req.body

        if (!room_id || !text) { return res.status(400).json({ message: "all field required" }) }

        const newMessage = await Message.create({
            room_id: room_id,
            text: text,
            sender: user.userId
        })

        res.status(201).json(newMessage)

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "error in getMessage contoller" })
    }
}


export const deleteMessage = async (req,res)=>{
    try {
        const user = req.userId
        const {selectedMessage} = req.body

        const deleteMessage = await Message.findByIdAndDelete(selectedMessage)

        if(!deleteMessage){return res.status(400)}
    } catch (error) {
        console.log(error)
    }
}