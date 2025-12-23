import { ReactNode } from "react";
import { CardUIState } from "./card.ui-state";
import { CardContainer } from "./card.styles";

interface CardProps {
  title: string;
  ui: CardUIState;
  children: ReactNode;
}

export default function Card({ title, ui, children }: CardProps) {
  return (
    <CardContainer data-selected={ui.isSelected}>
      <header>
        <h4>{title}</h4>
      </header>

      <section>{children}</section>
    </CardContainer>
  );
}
