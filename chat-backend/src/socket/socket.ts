import { Server } from "socket.io"
import Message from "../models/Message"
import jwt from "jsonwebtoken"

let onlineUsers = new Set<string>()

export const initSocket = (server: any) => {

    const io = new Server(server, {
        cors: { origin: "*" },
        maxHttpBufferSize: 10 * 1024 * 1024,
    })

    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth?.token
            if (!token) return next(new Error("Unauthorized"))

            const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string)
            socket.data.user = decoded
            next()
        } catch {
            next(new Error("Invalid token"))
        }
    })

    io.on("connection", (socket) => {

        const user: any = socket.data.user

        const username =
            user?.name ||
            user?.email?.split("@")[0] ||
            `user_${socket.id.slice(0, 5)}`

        socket.data.username = username

        // JOIN
        socket.on("join", async () => {

            onlineUsers.add(username)
            io.emit("users-count", onlineUsers.size)

            const history = await Message.find()
                .sort({ createdAt: 1 })
                .limit(50)
                .lean()

            socket.emit("message-history", history)
        })

        // MESSAGE (FIX: NO DUPLICATION ISSUE)
        socket.on("message", async ({ message, image }) => {
            const saved = await Message.create({
                username,
                message: message || "",
                image: image || null,
                seenBy: []
            })

            io.emit("message", saved)
        })

        // UPDATE
        socket.on("message-update", async ({ id, message }) => {
            const msg = await Message.findById(id)
            if (!msg || msg.username !== username) return

            const updated = await Message.findByIdAndUpdate(
                id,
                { message },
                { new: true }
            )

            if (updated) io.emit("message-updated", updated)
        })

        // DELETE
        socket.on("message-delete", async (id) => {
            const msg = await Message.findById(id)
            if (!msg || msg.username !== username) return

            await Message.findByIdAndDelete(id)
            io.emit("message-deleted", id)
        })

        // TYPING
        socket.on("typing", () => {
            socket.broadcast.emit("user-typing", username)
        })

        socket.on("stop-typing", () => {
            socket.broadcast.emit("user-typing", null)
        })

        // SEEN
        socket.on("seen", async (messageId) => {
            await Message.findByIdAndUpdate(
                messageId,
                { $addToSet: { seenBy: username } }
            )

            io.emit("message-seen", { messageId, username })
        })

        // DISCONNECT
        socket.on("disconnect", () => {
            onlineUsers.delete(username)
            io.emit("users-count", onlineUsers.size)
            socket.broadcast.emit("user-typing", null)
        })
    })
}