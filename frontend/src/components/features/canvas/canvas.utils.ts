// canvas.utils → funções puras (sem React, sem estado)

/* =========================
 * TYPES
 * ========================= */

import type { CanvasPosition, CanvasViewport } from "./canvas.types";

/* =========================
 * WORLD ↔ SCREEN
 * ========================= */

/**
 * Converte uma posição do WORLD SPACE para SCREEN SPACE
 */
export function worldToScreen(
  position: CanvasPosition,
  viewport: CanvasViewport
): CanvasPosition {
  return {
    x: position.x * viewport.zoom + viewport.offsetX,
    y: position.y * viewport.zoom + viewport.offsetY,
  };
}

/**
 * Converte uma posição do SCREEN SPACE para WORLD SPACE
 */
export function screenToWorld(
  position: CanvasPosition,
  viewport: CanvasViewport
): CanvasPosition {
  return {
    x: (position.x - viewport.offsetX) / viewport.zoom,
    y: (position.y - viewport.offsetY) / viewport.zoom,
  };
}

/* =========================
 * PAN / DRAG HELPERS
 * ========================= */

/**
 * Normaliza delta de mouse para WORLD SPACE
 */
export function normalizeDelta(
  dx: number,
  dy: number,
  zoom: number
): { dx: number; dy: number } {
  return {
    dx: dx / zoom,
    dy: dy / zoom,
  };
}

/* =========================
 * ZOOM HELPERS
 * ========================= */

/**
 * Aplica zoom mantendo o ponto do mouse FIXO no mundo
 * (zoom centrado no cursor)
 */
export function zoomAtPoint(
  viewport: CanvasViewport,
  mouseScreen: CanvasPosition,
  nextZoom: number
): CanvasViewport {
  // Ponto do mundo sob o mouse ANTES do zoom
  const worldPoint = screenToWorld(mouseScreen, viewport);

  return {
    zoom: nextZoom,
    offsetX: mouseScreen.x - worldPoint.x * nextZoom,
    offsetY: mouseScreen.y - worldPoint.y * nextZoom,
  };
}

/* =========================
 * GRID / SNAP
 * ========================= */

/**
 * Faz snap de uma posição do WORLD SPACE para a grid
 */
export function snapToGrid(
  position: CanvasPosition,
  gridSize: number
): CanvasPosition {
  return {
    x: Math.round(position.x / gridSize) * gridSize,
    y: Math.round(position.y / gridSize) * gridSize,
  };
}

/* =========================
 * LIMITERS
 * ========================= */

/**
 * Limita o zoom dentro de um intervalo seguro
 */
export function clampZoom(
  zoom: number,
  min = 0.2,
  max = 4
): number {
  return Math.min(max, Math.max(min, zoom));
}
