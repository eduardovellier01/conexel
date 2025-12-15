import { Request, Response } from "express";
import { chatService } from "./chat.service";

/* =========================
 * CHAT CONTROLLER
 * ========================= */

export const chatController = {
  async sendMessage(req: Request, res: Response) {
    /* =========================
     * PAYLOAD VALIDATION
     * ========================= */

    const { content } = req.body;

    // Campo obrigatório
    if (content === undefined) {
      return res.status(400).json({
        error: "Campo 'content' é obrigatório",
      });
    }

    // Tipo correto
    if (typeof content !== "string") {
      return res.status(400).json({
        error: "Campo 'content' deve ser uma string",
      });
    }

    // Valor válido
    if (content.trim().length === 0) {
      return res.status(400).json({
        error: "Campo 'content' não pode ser vazio",
      });
    }

    /* =========================
     * BUSINESS LOGIC
     * ========================= */

    try {
      const result = await chatService.sendMessage({ content });

      return res.status(200).json(result);
    } catch (error) {
      // Falha inesperada (IA, rede, infra)
      return res.status(500).json({
        error: "Erro interno ao processar mensagem",
      });
    }
  },
};
