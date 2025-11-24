import { Router } from "express";
import { profile, toggleGhost } from "../controllers/userController.js";

const router = Router();

router.get("/:id", profile);
router.post("/ghost", toggleGhost);

export default router;