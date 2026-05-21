import express from "express"
import { getTotalUser, getTotalMessage } from "../controllers/admin.controller"
import { authMiddleWare } from "../middleware/auth.middleware"

const router = express.Router()

router.get("/User", authMiddleWare, getTotalUser)

router.get("/Message", authMiddleWare, getTotalMessage)

export default router