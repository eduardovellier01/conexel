// features/canvas/cards/base/card.types.ts

export type CardID = string;
export type PortID = string;

/* =========================
 * CARD TYPE
 * ========================= */

export type CardType =
  | "text"
  | "code"
  | "task";

/* =========================
 * CARD PORT
 * ========================= */

export interface CardPort {
  id: PortID;
  name: string;
  dataType: "text" | "json" | "number" | "any";
}

/* =========================
 * BASE CARD
 * ========================= */

export interface BaseCard {
  id: CardID;
  type: CardType;

  position: {
    x: number;
    y: number;
  };

  inputs: CardPort[];
  outputs: CardPort[];
}
