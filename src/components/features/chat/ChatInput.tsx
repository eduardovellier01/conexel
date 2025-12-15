import { Plus, ArrowUp } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";

/* =========================
 * PROPS
 * ========================= */

interface ChatInputProps {
  onSendMessage: (content: string) => void;
  disabled?: boolean;
}

/* =========================
 * CHAT INPUT
 * ========================= */

export default function ChatInput({
  onSendMessage,
  disabled = false,
}: ChatInputProps) {
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  /* =========================
   * AUTO-RESIZE (ChatGPT-like)
   * ========================= */

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = "0px";
    el.style.height = Math.min(el.scrollHeight, 160) + "px";
  }, [value]);

  /* =========================
   * SUBMIT
   * ========================= */

  const submit = useCallback(() => {
    const content = value.trim();
    if (!content || disabled) return;

    onSendMessage(content);
    setValue("");
  }, [value, disabled, onSendMessage]);

  /* =========================
   * KEYBOARD HANDLING
   * ========================= */

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  /* =========================
   * RENDER
   * ========================= */

  return (
    <div className="relative p-3">
      <div
        className="
          flex items-end gap-2
          rounded-2xl
          bg-[#2a2b2f]
          border border-white/10
          px-3 py-2
        "
      >
        {/* LEFT ACTION */}
        <button
          type="button"
          disabled={disabled}
          className="
            h-9 w-9 flex items-center justify-center
            rounded-lg
            text-white/70
            hover:text-white
            hover:bg-white/10
            transition
            disabled:opacity-40
            disabled:hover:bg-transparent
          "
          aria-label="Add context"
        >
          <Plus className="h-5 w-5" />
        </button>

        {/* TEXTAREA */}
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Pergunte alguma coisa"
          rows={1}
          disabled={disabled}
          className="
            flex-1
            resize-none
            bg-transparent
            outline-none
            text-sm
            text-white
            placeholder:text-white/50
            leading-6
            max-h-40
            py-1
            disabled:opacity-50
          "
        />

        {/* SEND */}
        <button
          type="button"
          onClick={submit}
          disabled={disabled || !value.trim()}
          className="
            h-9 w-9 flex items-center justify-center
            rounded-lg
            bg-white
            hover:bg-white/90
            transition
            disabled:opacity-40
            disabled:hover:bg-white
          "
          aria-label="Send message"
        >
          <ArrowUp className="h-5 w-5 text-slate-600" />
        </button>
      </div>
    </div>
  );
}
