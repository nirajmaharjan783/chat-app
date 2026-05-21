import express from "express"
import { getMessages, updateMessage, deleteMessage } from "../controllers/messageController"
import { authMiddleWare } from "../middleware/auth.middleware"

const router = express.Router()

router.get("/", authMiddleWare, getMessages)

router.put("/:id", authMiddleWare, updateMessage)

router.delete("/:id", authMiddleWare, deleteMessage)

export default router