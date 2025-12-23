// canvas.types → contrato serializável (JSON)

/* =========================
 * CANVAS CORE TYPES
 * ========================= */

/**
 * Identificador único genérico
 */
export type ID = string;

/**
 * Posição no espaço infinito (WORLD SPACE)
 */
export interface CanvasPosition {
  x: number;
  y: number;
}

/**
 * Dimensões de um node
 * (largura fixa, altura controlada)
 */
export interface CanvasSize {
  width: number;
  height: number;
}

/**
 * Estado da viewport (câmera)
 */
export interface CanvasViewport {
  zoom: number;      // ex: 1 = 100%
  offsetX: number;  // pan horizontal
  offsetY: number;  // pan vertical
}

/**
 * Tipos possíveis de nodes (semânticos)
 */
export type CanvasNodeKind =
  | "text"
  | "block"
  | "group"
  | "decision"
  | "code";

/**
 * Conteúdo semântico do node
 * (separado da estrutura visual)
 */
export interface CanvasNodeContent {
  title: string;    // identidade curta do node
  body: string;     // conteúdo explicativo / lógico / markdown
}

/**
 * Node do canvas (WORLD ENTITY)
 */
export interface CanvasNode {
  id: ID;

  kind: CanvasNodeKind;            // tipo semântico do node

  position: CanvasPosition;        // posição no mundo
  size: CanvasSize;                // dimensões no mundo

  content: CanvasNodeContent;      // conteúdo semântico (title + body)

  selected: boolean;               // estado de UI (derivado, mas serializável)
}

/**
 * Conexão entre nodes (futuro)
 */
export interface CanvasEdge {
  id: ID;
  from: ID;
  to: ID;
}

/**
 * Estado global do canvas
 */
export interface CanvasState {
  nodes: CanvasNode[];
  edges: CanvasEdge[];

  viewport: CanvasViewport;
}
