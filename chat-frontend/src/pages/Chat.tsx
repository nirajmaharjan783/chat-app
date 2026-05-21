import { useEffect, useRef, useState } from "react"
import { socket } from "../socket/socket"

interface ChatMessage {
    _id: string
    username: string
    message: string
    image?: string | null
    seenBy?: string[]
}

const emojis = ["😊", "😂", "🔥", "❤️", "👍", "😎", "🙏", "🎉", "💯", "🥳"]

export default function Chat() {

    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [typingUser, setTypingUser] = useState<string | null>(null)
    const [editId, setEditId] = useState<string | null>(null)
    const [image, setImage] = useState<string | null>(null)
    const [userCount, setUserCount] = useState(0)
    const [showEmoji, setShowEmoji] = useState(false)

    const username = localStorage.getItem("username") || "User"

    const typingRef = useRef<any>(null)
    const fileRef = useRef<HTMLInputElement | null>(null)
    const bottomRef = useRef<HTMLDivElement | null>(null)

    // AUTO SCROLL
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])

    // SOCKET
    useEffect(() => {

        socket.connect()
        socket.emit("join")

        socket.on("message", (data: ChatMessage) => {
            setMessages(prev => {
                if (prev.some(m => m._id === data._id)) return prev
                return [...prev, data]
            })
        })

        socket.on("message-updated", (updated: ChatMessage) => {
            setMessages(prev =>
                prev.map(m => m._id === updated._id ? updated : m)
            )
        })

        socket.on("message-deleted", (id: string) => {
            setMessages(prev => prev.filter(m => m._id !== id))
        })

        socket.on("users-count", setUserCount)
        socket.on("user-typing", setTypingUser)

        return () => {
            socket.off()
            socket.disconnect()
        }

    }, [])

    // ENTER SEND FIX
    const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            sendMessage()
        }
    }

    // typing
    const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMessage(e.target.value)
        socket.emit("typing")

        if (typingRef.current) clearTimeout(typingRef.current)

        typingRef.current = setTimeout(() => {
            socket.emit("stop-typing")
        }, 700)
    }

    // IMAGE
    const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const reader = new FileReader()
        reader.onload = () => setImage(reader.result as string)
        reader.readAsDataURL(file)

        e.target.value = ""
    }

    // SEND
    const sendMessage = () => {

        if (!message.trim() && !image) return

        if (editId) {
            socket.emit("message-update", { id: editId, message })
            setEditId(null)
        } else {
            socket.emit("message", { message, image })
        }

        setMessage("")
        setImage(null)
        socket.emit("stop-typing")
    }

    const deleteMsg = (id: string) => {
        socket.emit("message-delete", id)
    }

    return (
        <div className="h-screen flex flex-col bg-[#e5ddd5]">

            {/* HEADER */}
            <div className="bg-[#075e54] text-white px-4 py-3">
                <div className="font-bold">Chat App</div>
                <div className="text-xs">{userCount} online</div>
            </div>

            {/* CHAT */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">

                {messages.map(msg => (
                    <div key={msg._id} className={`flex ${msg.username === username ? "justify-end" : "justify-start"}`}>

                        <div className="max-w-[75%] px-3 py-2 bg-white rounded shadow text-sm">

                            <div className="text-xs text-blue-600 font-bold">
                                {msg.username}
                            </div>

                            {msg.image && (
                                <img src={msg.image} className="rounded mb-1 max-h-60" />
                            )}

                            <div>{msg.message}</div>

                            <div className="flex gap-2 mt-2 text-xs">
                                <button onClick={() => setEditId(msg._id)} className="text-blue-600">Edit</button>
                                <button onClick={() => deleteMsg(msg._id)} className="text-red-500">Delete</button>
                            </div>

                        </div>
                    </div>
                ))}

                {typingUser && (
                    <div className="text-xs text-gray-500">
                        {typingUser} is typing...
                    </div>
                )}

                <div ref={bottomRef} />
            </div>

            {/* INPUT AREA */}
            <div className="p-2 bg-white flex flex-col gap-2">

                {/* IMAGE PREVIEW */}
                {image && (
                    <div className="flex items-center gap-2">
                        <img
                            src={image}
                            className="h-12 w-12 object-cover rounded border"
                        />
                        <button
                            onClick={() => setImage(null)}
                            className="text-red-500 text-xs"
                        >
                            remove
                        </button>
                    </div>
                )}

                <div className="flex gap-2 items-center relative">

                    {/* FILE */}
                    <input
                        type="file"
                        ref={fileRef}
                        onChange={handleImage}
                        className="hidden"
                    />

                    <button onClick={() => fileRef.current?.click()}>
                        📎
                    </button>

                    {/* EMOJI */}
                    <button onClick={() => setShowEmoji(v => !v)}>
                        😊
                    </button>

                    {showEmoji && (
                        <div className="absolute bottom-14 left-2 bg-white shadow p-2 grid grid-cols-5 gap-2 z-50">
                            {emojis.map(e => (
                                <button
                                    key={e}
                                    onClick={() => setMessage(p => p + e)}
                                >
                                    {e}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* TEXT INPUT */}
                    <input
                        value={message}
                        onChange={handleTyping}
                        onKeyDown={handleKey}
                        placeholder={editId ? "Edit message..." : "Type message..."}
                        className="flex-1 border px-3 py-2 rounded-full"
                    />

                    {/* SEND */}
                    <button
                        onClick={sendMessage}
                        className="bg-green-600 text-white px-4 py-2 rounded-full"
                    >
                        {editId ? "Update" : "Send"}
                    </button>

                </div>
            </div>
        </div>
    )
}
