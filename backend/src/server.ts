// backend/server.ts

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import chatRoutes from "./modules/chat/chat.route";

/* =========================
 * ENV
 * ========================= */

dotenv.config();
w
/* =========================
 * APP
 * ========================= */

const app = express();

/* =========================
 * MIDDLEWARES
 * ========================= */

app.use(cors());
app.use(express.json());

/* =========================
 * ROUTES
 * ========================= */

app.use("/chat", chatRoutes);

/* =========================
 * HEALTH CHECK
 * ========================= */

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

/* =========================
 * SERVER
 * ========================= */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
});
