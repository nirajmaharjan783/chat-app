"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const messageSchema = new mongoose_1.default.Schema({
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
}, { timestamps: true });
exports.default = mongoose_1.default.model("Message", messageSchema);
