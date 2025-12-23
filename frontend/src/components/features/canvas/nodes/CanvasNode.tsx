import { useEffect, useRef, useState } from "react";
import type { CanvasNode as CanvasNodeType } from "../canvas.types";
import type { CanvasAction } from "../canvas.actions";

/* =========================
 * PROPS
 * ========================= */

interface CanvasNodeProps {
  node: CanvasNodeType;
  dispatch: React.Dispatch<CanvasAction>;
}

/* =========================
 * CANVAS NODE
 * ========================= */

export default function CanvasNode({ node, dispatch }: CanvasNodeProps) {
  const nodeRef = useRef<HTMLDivElement>(null);

  /* =========================
   * DRAG STATE
   * ========================= */

  const [isDragging, setIsDragging] = useState(false);

  const dragStart = useRef({ x: 0, y: 0 });
  const nodeStart = useRef({ x: 0, y: 0 });

  /* =========================
   * EDIT STATE (LOCAL)
   * ========================= */

  const [editingTitle, setEditingTitle] = useState(false);
  const [editingBody, setEditingBody] = useState(false);

  const [draftTitle, setDraftTitle] = useState(node.content.title);
  const [draftBody, setDraftBody] = useState(node.content.body);

  useEffect(() => {
    setDraftTitle(node.content.title);
    setDraftBody(node.content.body);
  }, [node.content.title, node.content.body]);

  /* =========================
   * MOUSE DOWN
   * ========================= */

  function handleMouseDown(e: React.MouseEvent) {
    // não permitir drag enquanto edita
    if (editingTitle || editingBody) return;

    e.stopPropagation();
    e.preventDefault();

    // seleção é SEMPRE responsabilidade do reducer
    dispatch({
      type: "SELECT_NODE",
      payload: { id: node.id },
    });

    setIsDragging(true);

    dragStart.current = { x: e.clientX, y: e.clientY };
    nodeStart.current = {
      x: node.position.x,
      y: node.position.y,
    };
  }

  /* =========================
   * DRAG MOVE / END
   * ========================= */

  useEffect(() => {
    if (!isDragging) return;

    function handleMouseMove(e: MouseEvent) {
      dispatch({
        type: "MOVE_NODE",
        payload: {
          id: node.id,
          x:
            nodeStart.current.x +
            (e.clientX - dragStart.current.x),
          y:
            nodeStart.current.y +
            (e.clientY - dragStart.current.y),
        },
      });
    }

    function handleMouseUp() {
      setIsDragging(false);
    }

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMouseMove
      );
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, node.id, dispatch]);

  /* =========================
   * SAVE HELPERS
   * ========================= */

  function saveTitle() {
    dispatch({
      type: "UPDATE_NODE",
      payload: {
        id: node.id,
        content: { title: draftTitle },
      },
    });
    setEditingTitle(false);
  }

  function saveBody() {
    dispatch({
      type: "UPDATE_NODE",
      payload: {
        id: node.id,
        content: { body: draftBody },
      },
    });
    setEditingBody(false);
  }

  /* =========================
   * RENDER
   * ========================= */

  return (
    <div
      ref={nodeRef}
      onMouseDown={handleMouseDown}
      className={`
        absolute cursor-move select-none rounded-2xl
        bg-[#202124] text-white
        shadow-[0_8px_24px_rgba(0,0,0,0.35)]
        ${
          node.selected
            ? "ring-2 ring-blue-500"
            : "ring-1 ring-white/10"
        }
      `}
      style={{
        left: node.position.x,
        top: node.position.y,
        width: node.size.width,
        height: node.size.height,
      }}
    >
      <div className="flex h-full w-full flex-col gap-2 p-4">
        {/* TITLE */}
        {editingTitle ? (
          <input
            autoFocus
            className="bg-transparent text-sm font-semibold outline-none"
            value={draftTitle}
            onChange={(e) =>
              setDraftTitle(e.target.value)
            }
            onBlur={saveTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveTitle();
              if (e.key === "Escape") {
                setDraftTitle(node.content.title);
                setEditingTitle(false);
              }
            }}
          />
        ) : (
          <div
            className="cursor-text text-sm font-semibold"
            onDoubleClick={() =>
              setEditingTitle(true)
            }
          >
            {node.content.title || "Untitled"}
          </div>
        )}

        <div className="h-px w-full bg-white/10" />

        {/* BODY */}
        {editingBody ? (
          <textarea
            autoFocus
            className="flex-1 resize-none bg-transparent text-xs outline-none"
            value={draftBody}
            onChange={(e) =>
              setDraftBody(e.target.value)
            }
            onBlur={saveBody}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setDraftBody(node.content.body);
                setEditingBody(false);
              }
              if (
                e.key === "Enter" &&
                e.ctrlKey
              )
                saveBody();
            }}
          />
        ) : (
          <div
            className="flex-1 cursor-text overflow-hidden text-xs text-white/80"
            onDoubleClick={() =>
              setEditingBody(true)
            }
          >
            {node.content.body ||
              "Double-click to edit"}
          </div>
        )}
      </div>
    </div>
  );
}
