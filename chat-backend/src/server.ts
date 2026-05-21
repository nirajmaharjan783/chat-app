import dotenv from "dotenv"
dotenv.config()

import http from "http"
import app from "./app"
import connectDB from "./config/db"
import { initSocket } from "./socket/socket"

const startServer = async () => {
    try {
        await connectDB()

        const server = http.createServer(app)

        initSocket(server)

        server.listen(5000, () => {
            console.log("Server is running on port 5000")
        })
    } catch (error) {
        console.log("Server startup error:", error)
    }
}

startServer()