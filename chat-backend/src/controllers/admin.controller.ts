import User from "../models/User";
import Message from "../models/Message";

export const getTotalUser = async (req: any, res: any) => {

    const users = await User.countDocuments()
    res.json({ getTotalUser: users })
}

export const getTotalMessage = async (req: any, res: any) => {

    const messages = await Message.countDocuments()
    res.json({ getTotalMessage: messages })
}