import styled from "styled-components";

export const DetailGrid = styled.dl`
  display: grid;
  grid-template-columns: 140px 1fr;
  row-gap: 12px;
  column-gap: 16px;
  margin: 0;
`;

export const Term = styled.dt`
  font-size: 13px;
  color: var(--text-muted);
`;

export const Value = styled.dd`
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
  word-break: break-word;
`;
