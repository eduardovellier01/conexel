// features/canvas/nodes/node.types.ts
// contrato serializável do NODE (WORLD ENTITY)

/* =========================
 * IMPORTS BÁSICOS
 * ========================= */

import type {
  ID,
  CanvasPosition,
  CanvasSize,
  CanvasNodeKind,
} from "../canvas.types";

/* =========================
 * EXECUTION / AI
 * ========================= */

/**
 * Estado de execução do node
 */
export type NodeStatus =
  | "idle"
  | "running"
  | "done"
  | "error";

/**
 * Resultado gerado por IA ou engine
 */
export interface NodeResult {
  output: string;          // texto final (IA, código, decisão, etc.)
  model?: string;          // ex: gpt-4, llama, etc.
  tokensUsed?: number;     // opcional
  durationMs?: number;     // opcional
  error?: string;          // se status === "error"
}

/* =========================
 * NODE DATA (PAYLOAD ÚNICO)
 * ========================= */

export interface NodeData {
  /**
   * Conteúdo principal do node
   * (prompt, texto, código, regra, etc.)
   */
  input: string;

  /**
   * Estado atual de execução
   */
  status: NodeStatus;

  /**
   * Resultado da IA / engine
   */
  result?: NodeResult;

  /**
   * Campo livre para evolução futura
   * (config, params, flags, etc.)
   */
  meta?: Record<string, any>;
}

/* =========================
 * NODE MODEL
 * ========================= */

export interface CanvasNodeModel {
  id: ID;

  kind: CanvasNodeKind;        // tipo semântico

  position: CanvasPosition;   // posição no mundo
  size: CanvasSize;           // dimensões no mundo

  data: NodeData;             // payload único do node

  /**
   * UI STATE
   * (você decidiu manter serializável)
   */
  selected: boolean;
}
