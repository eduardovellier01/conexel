import OpenAI from "openai";

/* =========================
 * CLIENTE OPENAI
 * ========================= */

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/* =========================
 * TIPOS
 * ========================= */

export interface ChatServiceInput {
  content: string;
}

export interface ChatServiceOutput {
  message: string;
}

/* =========================
 * CHAT SERVICE
 * ========================= */

export const chatService = {
  async sendMessage(
    input: ChatServiceInput
  ): Promise<ChatServiceOutput> {
    const { content } = input;

    if (!content || content.trim() === "") {
      throw new Error("Mensagem vazia");
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Você é uma IA técnica, objetiva, direta e especializada em tecnologia.",
        },
        {
          role: "user",
          content,
        },
      ],
      temperature: 0.4,
    });

    return {
      message:
        completion.choices[0]?.message?.content ??
        "Não foi possível gerar uma resposta.",
    };
  },
};
