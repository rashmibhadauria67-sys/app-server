import { Router } from "express";
import { sendRequest, respondRequest } from "../controllers/friendController.js";

const router = Router();

router.post("/request", sendRequest);
router.post("/respond", respondRequest);

export default router;