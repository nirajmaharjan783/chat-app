"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const messageController_1 = require("../controllers/messageController");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = express_1.default.Router();
router.get("/", auth_middleware_1.authMiddleWare, messageController_1.getMessages);
router.put("/:id", auth_middleware_1.authMiddleWare, messageController_1.updateMessage);
router.delete("/:id", auth_middleware_1.authMiddleWare, messageController_1.deleteMessage);
exports.default = router;
