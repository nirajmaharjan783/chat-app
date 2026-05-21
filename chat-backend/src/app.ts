import express from "express"
import cors from "cors"
import adminRoutes from "./routes/admin.routes"
import authRoutes from "./routes/auth.routes"
import messageRoutes from './routes/message.routes'

const app = express()
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true
}))

app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/messages", messageRoutes)

app.get("/", (req, res) => {
    res.send("Server is running")
})

export default app