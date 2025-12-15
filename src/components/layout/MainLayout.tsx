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
      {/* Chat panel */}
      <section
        className="
          w-[38%]
          min-w-[360px]
          border-r
          border-white/10
          flex
          flex-col
          overflow-hidden
        "
      >
        <ChatPanel />
      </section>

      {/* Canvas panel */}
      <section
        className="
          flex-1
          min-w-[480px]
          flex
          overflow-hidden
        "
      >
        <CanvasPanel />
      </section>
    </main>
  );
}
