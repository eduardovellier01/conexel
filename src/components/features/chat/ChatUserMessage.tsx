// src/components/features/chat/ChatUserMessage.tsx

import type { ChatMessage } from "./Types";

interface Props {
  message: ChatMessage;
}

export default function ChatUserMessage({ message }: Props) {
  return (
    <div className="flex justify-end">
      <div
        className="
          max-w-[75%]
          rounded-2xl
          bg-[#2a2b2f]
          px-4 py-2
          text-sm
          text-white
        "
      >
        {message.content}
      </div>
    </div>
  );
}
