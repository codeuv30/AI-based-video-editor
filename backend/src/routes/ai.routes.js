import { Router } from "express";
import { sendMessage } from "../controllers/ai.controller.js";
import { authenticateUser } from "../middlewares/user.middlewares.js"

const router = Router();

router.post("/send-message", authenticateUser, sendMessage)

export default router;