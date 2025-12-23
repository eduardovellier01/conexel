import styled from "styled-components";

export const CardContainer = styled.div`
  width: 260px;
  background: #111;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.08);
  padding: 12px;
  color: white;

  &[data-selected="true"] {
    border-color: rgba(255,255,255,0.4);
  }

  header {
    font-size: 14px;
    opacity: 0.85;
    margin-bottom: 8px;
  }
`;
