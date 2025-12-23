// features/canvas/cards/base/card.state.ts

export type CardExecutionState =
  | "idle"
  | "validating"
  | "ready"
  | "running"
  | "success"
  | "error"
  | "cancelled";

export interface CardRuntimeState {
  state: CardExecutionState;
  error?: string;
  startedAt?: number;
  finishedAt?: number;
}
