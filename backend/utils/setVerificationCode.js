import { User } from "../models/user.model.js"


//front end akan fetch api post ini


export const verification = async(req,res)=>{
    try {
        const uId = req.userId
        const {vCode} = req.body
        const timeExpired = Date.now()+ 10 * 60 * 1000
        
        const user = await User.findByIdAndUpdate(uId.userId,{verificationToken : vCode,verificationTokenExpiresAt:timeExpired})

        res.status(200).json(user)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message : "error in sending verification token"
        }
        )
    }
}