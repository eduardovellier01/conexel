// src/components/features/chat/ChatAIMessage.tsx

import type { ChatMessage } from "./Types";

interface Props {
  message: ChatMessage;
}

export default function ChatAIMessage({ message }: Props) {
  return (
    <div className="flex justify-start">
      <div
        className="
          max-w-[75%]
          rounded-2xl
          bg-[#242528]
          px-4 py-2
          text-sm
          text-white/90
        "
      >
        {message.content}
      </div>
    </div>
  );
}
