// canvas.reducer.ts
// Engine central do Canvas (state machine)

import type {
  CanvasState,
  CanvasNode,
  CanvasNodeKind,
  CanvasViewport,
  ID,
} from "./canvas.types";
import type { CanvasAction } from "./canvas.actions";

/* =========================
 * INITIAL STATE
 * ========================= */

export const initialCanvasState: CanvasState = {
  nodes: [],
  edges: [],
  viewport: {
    offsetX: 0,
    offsetY: 0,
    zoom: 1,
  },
};

/* =========================
 * HELPERS (INVARIANTES)
 * ========================= */

/**
 * Cria um node garantindo
 * todas as invariantes do domínio
 */
function createCanvasNode(params: {
  id: ID;
  kind: CanvasNodeKind;
  x: number;
  y: number;
  content?: {
    title?: string;
    body?: string;
  };
}): CanvasNode {
  return {
    id: params.id,
    kind: params.kind,

    position: {
      x: params.x,
      y: params.y,
    },

    size: {
      width: 240,
      height: 120,
    },

    content: {
      title: params.content?.title ?? "",
      body: params.content?.body ?? "",
    },

    selected: false,
  };
}

/* =========================
 * CANVAS REDUCER
 * ========================= */

export function canvasReducer(
  state: CanvasState,
  action: CanvasAction
): CanvasState {
  switch (action.type) {
    /* =========================
     * VIEWPORT (CÂMERA)
     * ========================= */

    case "SET_VIEWPORT": {
      const viewport: CanvasViewport = action.payload;

      return {
        ...state,
        viewport,
      };
    }

    case "PAN_VIEWPORT": {
      const { dx, dy } = action.payload;

      return {
        ...state,
        viewport: {
          ...state.viewport,
          offsetX: state.viewport.offsetX + dx,
          offsetY: state.viewport.offsetY + dy,
        },
      };
    }

    case "ZOOM_VIEWPORT": {
      return {
        ...state,
        viewport: {
          ...state.viewport,
          zoom: action.payload.zoom,
        },
      };
    }

    /* =========================
     * SELECTION (INVARIANTE)
     * ========================= */

    case "CLEAR_SELECTION": {
      return {
        ...state,
        nodes: state.nodes.map((node) => ({
          ...node,
          selected: false,
        })),
      };
    }

    case "SELECT_NODE": {
      const { id } = action.payload;

      return {
        ...state,
        nodes: state.nodes.map((node) => ({
          ...node,
          selected: node.id === id,
        })),
      };
    }

    /* =========================
     * NODES (WORLD SPACE)
     * ========================= */

    case "ADD_NODE": {
      const { id, x, y, kind, content } = action.payload;

      const newNode = createCanvasNode({
        id,
        kind,
        x,
        y,
        content,
      });

      return {
        ...state,
        nodes: [...state.nodes, newNode],
      };
    }

    case "MOVE_NODE": {
      const { id, x, y } = action.payload;

      return {
        ...state,
        nodes: state.nodes.map((node) =>
          node.id === id
            ? {
                ...node,
                position: { x, y },
              }
            : node
        ),
      };
    }

    case "UPDATE_NODE": {
      const { id, ...patch } = action.payload;

      return {
        ...state,
        nodes: state.nodes.map((node) => {
          if (node.id !== id) return node;

          return {
            ...node,

            content: patch.content
              ? {
                  title:
                    patch.content.title ?? node.content.title,
                  body:
                    patch.content.body ?? node.content.body,
                }
              : node.content,

            position: patch.position
              ? { ...node.position, ...patch.position }
              : node.position,

            size: patch.size
              ? { ...node.size, ...patch.size }
              : node.size,

            // ⚠️ selected NÃO é decidido aqui
            // seleção é responsabilidade exclusiva
            // das actions SELECT_NODE / CLEAR_SELECTION
            selected: node.selected,
          };
        }),
      };
    }

    case "REMOVE_NODE": {
      return {
        ...state,
        nodes: state.nodes.filter(
          (node) => node.id !== action.payload.id
        ),
      };
    }

    /* =========================
     * HYDRATION / LOAD
     * ========================= */

    case "HYDRATE_STATE": {
      return action.payload;
    }

    /* =========================
     * DEFAULT
     * ========================= */

    default:
      return state;
  }
}
