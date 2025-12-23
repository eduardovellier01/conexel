import { useReducer, useRef, useState } from "react";

import CanvasNode from "./nodes/CanvasNode";
import { canvasReducer, initialCanvasState } from "./canvas.reducer";
import type { CanvasNode as CanvasNodeType } from "./canvas.types";

export default function CanvasView() {
  /* =========================
   * CANVAS STATE (ENGINE)
   * ========================= */

  const [state, dispatch] = useReducer(
    canvasReducer,
    initialCanvasState
  );

  /* =========================
   * CAMERA STATE
   * ========================= */

  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isPanning, setIsPanning] = useState(false);

  const panStart = useRef({ x: 0, y: 0 });
  const offsetStart = useRef({ x: 0, y: 0 });

  /* =========================
   * PAN
   * ========================= */

  function handleMouseDown(e: React.MouseEvent) {
    // clique esquerdo no canvas vazio → desmarca seleção
    if (e.button === 0) {
      dispatch({ type: "CLEAR_SELECTION" });
    }

    // pan com botão do meio
    if (e.button !== 1) return;
    e.preventDefault();

    setIsPanning(true);
    panStart.current = { x: e.clientX, y: e.clientY };
    offsetStart.current = { ...offset };
  }

  function handleMouseMove(e: React.MouseEvent) {
    if (!isPanning) return;

    const dx = e.clientX - panStart.current.x;
    const dy = e.clientY - panStart.current.y;

    setOffset({
      x: offsetStart.current.x + dx,
      y: offsetStart.current.y + dy,
    });
  }

  function handleMouseUp() {
    setIsPanning(false);
  }

  /* =========================
   * ZOOM
   * ========================= */

  function handleWheel(e: React.WheelEvent) {
    e.preventDefault();

    const zoomSpeed = 0.0015;
    const delta = -e.deltaY * zoomSpeed;

    setZoom((prev) => {
      const next = prev + delta;
      return Math.min(Math.max(next, 0.2), 4);
    });
  }

  /* =========================
   * GRID CONFIG
   * ========================= */

  const baseGridSize = 32;
  const minGridSize = 8;
  const maxGridSize = 96;

  const gridSize = Math.min(
    Math.max(baseGridSize * zoom, minGridSize),
    maxGridSize
  );

  /* =========================
   * SELECTION INFO
   * ========================= */

  const selectedNode = state.nodes.find(
    (node) => node.selected
  );

  /* =========================
   * RENDER
   * ========================= */

  return (
    <div
      className={`
        w-full h-full relative overflow-hidden
        ${isPanning ? "cursor-grabbing" : "cursor-grab"}
      `}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* DEBUG — ADD CARD */}
      <div className="absolute top-4 left-4 z-50 flex flex-col gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();

            dispatch({
              type: "ADD_NODE",
              payload: {
                id: crypto.randomUUID(),
                x: -offset.x + 200,
                y: -offset.y + 200,
                kind: "block",
                content: {
                  title: "",
                  body: "",
                },
              },
            });
          }}
          className="
            rounded-md bg-blue-600 px-3 py-2
            text-sm text-white hover:bg-blue-700
          "
        >
          + Add Card
        </button>

        {/* INDICADOR DE SELEÇÃO */}
        <div className="text-xs text-white/80">
          {selectedNode
            ? `Selecionado: ${selectedNode.content.title || "Untitled"}`
            : "Nenhum card selecionado"}
        </div>
      </div>

      {/* GRID */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.25) 1px, transparent 1px)",
          backgroundSize: `${gridSize}px ${gridSize}px`,
          backgroundPosition: `${offset.x}px ${offset.y}px`,
        }}
      />

      {/* WORLD */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        {state.nodes.map((node: CanvasNodeType) => (
          <CanvasNode
            key={node.id}
            node={node}
            dispatch={dispatch}
          />
        ))}
      </div>
    </div>
  );
}
