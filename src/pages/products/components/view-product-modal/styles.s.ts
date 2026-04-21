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

export const Badge = styled.span<{ $low: boolean }>`
  margin-left: 8px;
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  background: ${({ $low }) => ($low ? "var(--warning-soft)" : "var(--success-soft)")};
  color: ${({ $low }) => ($low ? "var(--warning)" : "var(--success)")};
`;
