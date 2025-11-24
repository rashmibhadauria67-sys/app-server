import { Router } from "express";
import { sendMessage, history } from "../controllers/chatController.js";

const router = Router();

router.get("/history", history);
router.post("/send", sendMessage);

export default router;