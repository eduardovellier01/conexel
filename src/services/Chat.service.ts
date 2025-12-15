// src/services/chat.service.ts

import type { SendMessagePayload } from "../components/features/chat/Types";

// URL do backend
const CHAT_API_URL = "http://localhost:3000/chat";  // Substitua pela URL real do backend

export async function sendChatMessage(
  payload: SendMessagePayload
): Promise<{ message: string; cognitiveState?: string }> {
  try {
    const response = await fetch(CHAT_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Erro na comunicação com o backend");
    }

    const data = await response.json();
    return { message: data.message };  // Resposta do backend com a resposta da IA
  } catch (error) {
    console.error("Erro ao comunicar com o backend:", error);
    throw new Error("Erro na comunicação com o backend");
  }
}
