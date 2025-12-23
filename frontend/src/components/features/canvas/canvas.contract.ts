// canvas.contract → fronteira entre Chat / IA ↔ Canvas
// Responsabilidade:
// - receber INTENÇÕES
// - usar matemática do canvas.utils
// - devolver CanvasAction prontas
// NÃO conhece React
// NÃO conhece reducer
// NÃO conhece UI

/* =========================
 * IMPORTS
 * ========================= */

import type {
    CanvasViewport,
    CanvasPosition,
    CanvasNode,
    ID,
  } from "./canvas.types";
  
  import type { CanvasAction } from "./canvas.actions";
  
  import {
    screenToWorld,
    snapToGrid,
  } from "./canvas.utils";
  
  /* =========================
   * INTENÇÕES DO CHAT / IA
   * ========================= */
  
  /**
   * Tipos de comandos que a IA pode pedir ao canvas
   */
  export type CanvasIntent =
    | {
        type: "CREATE_NODE";
        payload: {
          content: string;
          kind?: CanvasNode["kind"];
          width?: number;
          height?: number;
        };
      }
    | {
        type: "FOCUS_VIEWPORT";
        payload: {
          nodeId: ID;
        };
      };
  
  /* =========================
   * CONTEXTO DO CANVAS
   * ========================= */
  
  /**
   * Contexto mínimo necessário para o contrato operar
   */
  export interface CanvasContractContext {
    viewport: CanvasViewport;
    viewportSize: {
      width: number;
      height: number;
    };
    gridSize?: number;
  }
  
  /* =========================
   * CONTRACT ENTRYPOINT
   * ========================= */
  
  /**
   * Traduz uma intenção em uma ou mais CanvasActions
   */
  export function resolveCanvasIntent(
    intent: CanvasIntent,
    context: CanvasContractContext
  ): CanvasAction[] {
    switch (intent.type) {
      case "CREATE_NODE":
        return [createNodeAtViewport(intent.payload, context)];
  
      case "FOCUS_VIEWPORT":
        // reservado para o futuro
        return [];
  
      default:
        return [];
    }
  }
  
  /* =========================
   * HELPERS
   * ========================= */
  
  /**
   * Cria um node visível no viewport atual
   */
  function createNodeAtViewport(
    payload: {
      content: string;
      kind?: CanvasNode["kind"];
      width?: number;
      height?: number;
    },
    context: CanvasContractContext
  ): CanvasAction {
    const {
      viewport,
      viewportSize,
      gridSize = 32,
    } = context;
  
    /* =========================
     * CENTRO DA VIEWPORT (SCREEN)
     * ========================= */
  
    const screenCenter: CanvasPosition = {
      x: viewportSize.width / 2,
      y: viewportSize.height / 2,
    };
  
    /* =========================
     * CONVERTE PARA WORLD
     * ========================= */
  
    let worldPosition = screenToWorld(
      screenCenter,
      viewport
    );
  
    /* =========================
     * SNAP NA GRID
     * ========================= */
  
    worldPosition = snapToGrid(
      worldPosition,
      gridSize
    );
  
    /* =========================
     * NODE DEFAULTS
     * ========================= */
  
    const node: CanvasNode = {
      id: crypto.randomUUID(),
      kind: payload.kind ?? "block",
      content: payload.content,
      position: worldPosition,
      size: {
        width: payload.width ?? 240,
        height: payload.height ?? 120,
      },
      selected: true,
    };
  
    /* =========================
     * ACTION
     * ========================= */
  
    return {
      type: "ADD_NODE",
      payload: {
        id: node.id,
        x: node.position.x,
        y: node.position.y,
        kind: node.kind,
        content: node.content,
      },
    };
  }
  