// src/components/features/chat/ChatView.tsx

import { useCallback, useState } from "react";
import type { ChatMessage, ChatState, ChatViewProps } from "./Types";

import ChatMessageList from "./ChatMessageList";
import ChatUserMessage from "./ChatUserMessage";
import ChatAIMessage from "./ChatAIMessage";
import ChatInput from "./ChatInput";

import { sendChatMessage } from "../../../services/Chat.service";

/* =========================
 * ESTADO INICIAL
 * ========================= */

const initialState: ChatState = {
  messages: [],
  cognitiveState: "ideation",

  isSending: false,
  isTyping: false,
  error: null,
};

/* =========================
 * CHAT VIEW
 * ========================= */

export default function ChatView({ onSendMessage }: ChatViewProps) {
  const [state, setState] = useState<ChatState>(initialState);

  /* =========================
   * HANDLER REAL (CORE)
   * ========================= */

  const handleSendToChat = useCallback(
    async (content: string) => {
      if (!content.trim()) return;
      if (state.isSending) return;

      const userMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        kind: "input",
        content,
        cognitiveState: state.cognitiveState,
        createdAt: Date.now(),
      };

      // 1️⃣ Atualiza UI imediatamente
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, userMessage],
        isSending: true,
        isTyping: true,
        error: null,
      }));

      try {
        // 2️⃣ Notifica camada externa (analytics / engine)
        onSendMessage(content);

        // 3️⃣ Chama SERVICE (mock / backend / OpenAI)
        const result = await sendChatMessage({ content });

        // 4️⃣ Aplica retorno do service no estado
        setState((prev) => ({
          ...prev,
          messages: [...prev.messages, result.message],
          cognitiveState:
            result.cognitiveState ?? prev.cognitiveState,
          isSending: false,
          isTyping: false,
        }));
      } catch (err) {
        setState((prev) => ({
          ...prev,
          isSending: false,
          isTyping: false,
          error: "Erro ao obter resposta da IA",
        }));
      }
    },
    [state.isSending, state.cognitiveState, onSendMessage]
  );

  /* =========================
   * RENDER DE MENSAGEM
   * ========================= */

  const renderMessage = (message: ChatMessage) => {
    if (message.role === "user") {
      return <ChatUserMessage key={message.id} message={message} />;
    }

    return <ChatAIMessage key={message.id} message={message} />;
  };

  /* =========================
   * RENDER
   * ========================= */

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <ChatMessageList
          messages={state.messages}
          renderMessage={renderMessage}
        />

        {state.isTyping && (
          <div className="mt-2 text-sm text-white/50">
            Conexel está digitando…
          </div>
        )}

        {state.error && (
          <div className="mt-2 text-sm text-red-400">
            {state.error}
          </div>
        )}
      </div>

      <div className="border-t border-white/10">
        <ChatInput
          onSendMessage={handleSendToChat}
          disabled={state.isSending}
        />
      </div>
    </div>
  );
}
