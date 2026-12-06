import { Router } from 'express';
import { getMe, loginUser, registerUser } from '../controllers/user.controller.js';
import { authenticateUser } from "../middlewares/user.middlewares.js";

const router = Router();

router.get("/me", authenticateUser, getMe);
router.post("/register", registerUser);
router.post("/login", loginUser);

export default router;