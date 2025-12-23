// CanvasStage → representa o WORLD SPACE (apenas render)

import type {
    CanvasNode as CanvasNodeType,
    CanvasViewport,
  } from "./canvas.types";
  import type { CanvasAction } from "./canvas.actions";
  import CanvasNode from "./nodes/CanvasNode";
  
  /* =========================
   * PROPS
   * ========================= */
  
  interface CanvasStageProps {
    nodes: CanvasNodeType[];
    viewport: CanvasViewport;
    dispatch: React.Dispatch<CanvasAction>;
  }
  
  /* =========================
   * CANVAS STAGE
   * - World space
   * - Render puro
   * - Sem eventos
   * ========================= */
  
  export default function CanvasStage({
    nodes,
    viewport,
    dispatch,
  }: CanvasStageProps) {
    const { offsetX, offsetY, zoom } = viewport;
  
    return (
      <div
        className="absolute inset-0"
        style={{
          transform: `
            scale(${zoom})
            translate(${offsetX}px, ${offsetY}px)
          `,
          transformOrigin: "0 0",
        }}
      >
        {nodes.map((node) => (
          <CanvasNode
            key={node.id}
            node={node}
            dispatch={dispatch}
          />
        ))}
      </div>
    );
  }
  