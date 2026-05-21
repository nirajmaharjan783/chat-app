import mongoose from "mongoose"

const messageSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
        },
        message: {
            type: String,
            default: "",
            trim: false,
        },
        room: {
            type: String,
            default: "global",
        },
        seenBy: {
            type: [String],
            default: [],
        },
        reactions: {
            type: Map,
            of: String,
            default: {},
        },
        replyTo: {
            type: Object,
            default: null,
        },
        image: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }
)

export default mongoose.model("Message", messageSchema)