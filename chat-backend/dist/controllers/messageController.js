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
exports.deleteMessage = exports.updateMessage = exports.getMessages = void 0;
const Message_1 = __importDefault(require("../models/Message"));
const getMessages = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const message = yield Message_1.default.find();
    res.json(message);
    return res.status(500).json({ message: "Server error" });
});
exports.getMessages = getMessages;
const updateMessage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { message } = req.body;
        const updatedMessages = yield Message_1.default.findByIdAndUpdate(id, { message }, { new: true });
        if (!updatedMessages) {
            res.status(404).json({ message: "Message not found" });
        }
        res.json(updatedMessages);
    }
    catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});
exports.updateMessage = updateMessage;
const deleteMessage = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const deletedMessage = yield Message_1.default.findByIdAndDelete(id);
        if (!deletedMessage) {
            return res.status(404).json({ message: "Message not found" });
        }
        res.json({ message: "Deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ Message: "Server error" });
    }
});
exports.deleteMessage = deleteMessage;
