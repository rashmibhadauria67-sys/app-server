import { Router } from "express";
import { createPost, listFeed, likePost } from "../controllers/postController.js";

const router = Router();

router.get("/feed", listFeed);
router.post("/", createPost);
router.post("/like", likePost);

export default router;