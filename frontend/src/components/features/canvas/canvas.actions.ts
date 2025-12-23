// canvas.actions.ts
// Contrato de eventos do Canvas (event sourcing)

import type {
  CanvasState,
  CanvasNodeKind,
  ID,
  CanvasViewport,
} from "./canvas.types";

/* =========================
 * CORE / HYDRATION
 * ========================= */

/**
 * Substitui o estado inteiro do canvas
 * Usado para load, undo/redo, replay, sync
 */
export type HydrateStateAction = {
  type: "HYDRATE_STATE";
  payload: CanvasState;
};

/* =========================
 * VIEWPORT (CÂMERA)
 * ========================= */

export type SetViewportAction = {
  type: "SET_VIEWPORT";
  payload: CanvasViewport;
};

export type PanViewportAction = {
  type: "PAN_VIEWPORT";
  payload: {
    dx: number;
    dy: number;
  };
};

export type ZoomViewportAction = {
  type: "ZOOM_VIEWPORT";
  payload: {
    zoom: number;
    originX?: number;
    originY?: number;
  };
};

/* =========================
 * NODES (WORLD SPACE)
 * ========================= */

/**
 * Criação de node
 * - content é opcional e parcial
 * - reducer garante normalização
 */
export type AddNodeAction = {
  type: "ADD_NODE";
  payload: {
    id: ID;
    x: number;
    y: number;
    kind: CanvasNodeKind;
    content?: {
      title?: string;
      body?: string;
    };
  };
};

export type SelectNode = {
  type: "SELECT_NODE"
  payload:{
    id: string;
  } 
  };

export type MoveNodeAction = {
  type: "MOVE_NODE";
  payload: {
    id: ID;
    x: number;
    y: number;
  };
};

/**
 * Update parcial de node
 * - nunca exige payload completo
 * - merge seguro feito no reducer
 */
export type UpdateNodeAction = {
  type: "UPDATE_NODE";
  payload: {
    id: ID;
    selected?: boolean;

    content?: {
      title?: string;
      body?: string;
    };

    position?: {
      x?: number;
      y?: number;
    };

    size?: {
      width?: number;
      height?: number;
    };
  };
};

export type RemoveNodeAction = {
  type: "REMOVE_NODE";
  payload: {
    id: ID;
  };
};

/* =========================
 * SELECTION
 * ========================= */

/**
 * Limpa qualquer seleção ativa
 * Usado ao clicar no background,
 * ESC, troca de tool, etc.
 */
export type ClearSelectionAction = {
  type: "CLEAR_SELECTION";
};

/* =========================
 * CANVAS ACTION (UNION)
 * ========================= */

export type CanvasAction =
  | HydrateStateAction
  | SetViewportAction
  | PanViewportAction
  | ZoomViewportAction
  | AddNodeAction
  | MoveNodeAction
  | UpdateNodeAction
  | RemoveNodeAction
  | SelectNode
  | ClearSelectionAction;
