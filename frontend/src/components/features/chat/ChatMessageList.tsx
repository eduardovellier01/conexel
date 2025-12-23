// src/components/features/chat/ChatMessageList.tsx

import type { ChatMessage } from "./Types";

interface ChatMessageListProps {
  messages: ChatMessage[];
  renderMessage: (message: ChatMessage) => React.ReactNode;
}

/* =========================
 * CHAT MESSAGE LIST
 * ========================= */

export default function ChatMessageList({
  messages,
  renderMessage,
}: ChatMessageListProps) {
  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id}>{renderMessage(message)}</div>
      ))}
    </div>
  );
}
