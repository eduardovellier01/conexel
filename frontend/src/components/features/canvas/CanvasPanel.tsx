import CanvasView from "./CanvasView";

/**
 * CanvasPanel
 * - Container visual do canvas
 * - Define apenas o fundo base
 * - NÃO desenha grid
 * - NÃO aplica transform
 * - NÃO contém lógica
 */

export default function CanvasPanel() {
  return (
    <section className="relative w-full h-full overflow-hidden bg-black">
      {/* Canvas real */}
      <div className="relative w-full h-full">
        <CanvasView />
      </div>
    </section>
  );
}
