"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initSocket = void 0;
const socket_io_1 = require("socket.io");
const Message_1 = __importDefault(require("../models/Message"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
let onlineUsers = new Set();
const initSocket = (server) => {
    const io = new socket_io_1.Server(server, {
        cors: { origin: "*" },
        maxHttpBufferSize: 10 * 1024 * 1024,
    });
    io.use((socket, next) => {
        var _a;
        try {
            const token = (_a = socket.handshake.auth) === null || _a === void 0 ? void 0 : _a.token;
            if (!token)
                return next(new Error("Unauthorized"));
            const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
            socket.data.user = decoded;
            next();
        }
        catch (_b) {
            next(new Error("Invalid token"));
        }
    });
    io.on("connection", (socket) => {
        var _a;
        const user = socket.data.user;
        const username = (user === null || user === void 0 ? void 0 : user.name) ||
            ((_a = user === null || user === void 0 ? void 0 : user.email) === null || _a === void 0 ? void 0 : _a.split("@")[0]) ||
            `user_${socket.id.slice(0, 5)}`;
        socket.data.username = username;
        // JOIN
        socket.on("join", () => __awaiter(void 0, void 0, void 0, function* () {
            onlineUsers.add(username);
            io.emit("users-count", onlineUsers.size);
            const history = yield Message_1.default.find()
                .sort({ createdAt: 1 })
                .limit(50)
                .lean();
            socket.emit("message-history", history);
        }));
        // MESSAGE (FIX: NO DUPLICATION ISSUE)
        socket.on("message", (_a) => __awaiter(void 0, [_a], void 0, function* ({ message, image }) {
            const saved = yield Message_1.default.create({
                username,
                message: message || "",
                image: image || null,
                seenBy: []
            });
            io.emit("message", saved);
        }));
        // UPDATE
        socket.on("message-update", (_a) => __awaiter(void 0, [_a], void 0, function* ({ id, message }) {
            const msg = yield Message_1.default.findById(id);
            if (!msg || msg.username !== username)
                return;
            const updated = yield Message_1.default.findByIdAndUpdate(id, { message }, { new: true });
            if (updated)
                io.emit("message-updated", updated);
        }));
        // DELETE
        socket.on("message-delete", (id) => __awaiter(void 0, void 0, void 0, function* () {
            const msg = yield Message_1.default.findById(id);
            if (!msg || msg.username !== username)
                return;
            yield Message_1.default.findByIdAndDelete(id);
            io.emit("message-deleted", id);
        }));
        // TYPING
        socket.on("typing", () => {
            socket.broadcast.emit("user-typing", username);
        });
        socket.on("stop-typing", () => {
            socket.broadcast.emit("user-typing", null);
        });
        // SEEN
        socket.on("seen", (messageId) => __awaiter(void 0, void 0, void 0, function* () {
            yield Message_1.default.findByIdAndUpdate(messageId, { $addToSet: { seenBy: username } });
            io.emit("message-seen", { messageId, username });
        }));
        // DISCONNECT
        socket.on("disconnect", () => {
            onlineUsers.delete(username);
            io.emit("users-count", onlineUsers.size);
            socket.broadcast.emit("user-typing", null);
        });
    });
};
exports.initSocket = initSocket;
