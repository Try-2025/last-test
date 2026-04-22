import express from "express";
import { sendMessage, getMessages } from "../controllers/chat.controller.js";

const router = express.Router();

// GET dummy messages
router.get("/", getMessages);

// POST dummy message
router.post("/", sendMessage);

export default router;