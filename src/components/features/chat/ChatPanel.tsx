// src/components/features/chat/ChatPanel.tsx

import { useCallback } from "react";
import ChatView from "./ChatView";

export default function ChatPanel() {
  /* =========================
   * HANDLER EXTERNO (ENGINE)
   * ========================= */

  const handleSendMessage = useCallback((content: string) => {
    // Aqui entra:
    // - chamada de API
    // - chamada de IA real
    // - persistência
    // - logging
    // - analytics
    // - etc

    console.log("Mensagem recebida do ChatView:", content);
  }, []);

  /* =========================
   * RENDER
   * ========================= */

  return (
    <section className="flex h-full w-full flex-col bg-[#1f2023]">
      <div className="flex-1 overflow-hidden">
        <ChatView onSendMessage={handleSendMessage} />
      </div>
    </section>
  );
}
