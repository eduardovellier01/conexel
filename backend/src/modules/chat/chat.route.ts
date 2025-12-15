import { Router } from "express";
import { chatController } from "./chat.controller";

const router = Router();

/* =========================
 * CHAT ROUTES
 * ========================= */

router.post("/", chatController.sendMessage);

export default router;
