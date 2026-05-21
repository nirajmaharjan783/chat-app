import { Request, Response } from "express";
import Message from "../models/Message";

export const getMessages = async (req: Request, res: Response) => {

    const message = await Message.find()
    res.json(message)

    return res.status(500).json({ message: "Server error" })
}

export const updateMessage = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const { message } = req.body

        const updatedMessages = await Message.findByIdAndUpdate(id, { message }, { new: true })

        if (!updatedMessages) {
            res.status(404).json({ message: "Message not found" })
        }
        res.json(updatedMessages)

    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

export const deleteMessage = async (req: Request, res: Response) => {
    try {
        const { id } = req.params

        const deletedMessage = await Message.findByIdAndDelete(id)
        if (!deletedMessage) {

            return res.status(404).json({ message: "Message not found" })
        }

        res.json({ message: "Deleted successfully" })

    } catch (error) {
        res.status(500).json({ Message: "Server error" })
    }
}