/*
Responsabilidades do MainLayout.tsx
1. Container flex horizontal
2. Controlar proporções
3. Garantir altura total
4. Garantir scroll isolado
*/

import ChatPanel from "../../components/features/chat/ChatPanel";
import CanvasPanel from "../../components/features/canvas/CanvasPanel";

export default function MainLayout() {
  return (
    <main className="flex h-screen w-full overflow-hidden">
      {/* =========================
       * CHAT WRAPPER
       * ========================= */}
      <section
        className="
          relative
          w-[38%] min-w-[360px]
          flex
          flex-col
          overflow-hidden
          border-r border-white/10
          rounded-tr-lg rounded-br-lg
          bg-[#202123]
        "
      >
        <ChatPanel />

        {/* =========================
         * DEFORMAÇÃO / HANDLE
         * ========================= */}
        <div
          className="
            absolute top-1/2 right-[-12px] -translate-y-1/2
            flex flex-col items-center pointer-events-auto
          "
        >
          {/* Rampa superior */}
          <div className="w-[12px] h-[16px] bg-[#202123] rounded-tr-lg" />

          {/* Platô central */}
          <button
            className="
              w-[12px] h-[40px]
              bg-[#202123] flex items-center justify-center shadow-lg cursor-pointer
              hover:bg-[#2a2b2d] transition-colors
            "
            aria-label="Toggle chat panel"
          >
            <span className="text-xs text-gray-400 select-none">▶</span>
          </button>

          {/* Rampa inferior */}
          <div className="w-[12px] h-[16px] bg-[#202123] rounded-br-lg" />
        </div>
      </section>

      {/* =========================
       * CANVAS PANEL
       * ========================= */}
      <section
        className="
          flex-1 min-w-[480px]
          flex overflow-hidden
        "
      >
        <CanvasPanel />
      </section>
    </main>
  );
}
