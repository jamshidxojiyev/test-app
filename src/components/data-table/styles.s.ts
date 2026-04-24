import styled from "styled-components";

export const TableWrap = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
`;

export const Th = styled.th<{ $align?: "left" | "right" | "center" }>`
  text-align: ${({ $align }) => $align ?? "left"};
  padding: 14px 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--text-soft);
  border-bottom: 1px solid var(--border);
  background: var(--surface-2);
  white-space: nowrap;

  @media (max-width: 640px) {
    padding: 12px 14px;
  }
`;

export const Td = styled.td<{ $align?: "left" | "right" | "center" }>`
  text-align: ${({ $align }) => $align ?? "left"};
  padding: 14px 20px;
  color: var(--text);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;

  tr:last-child & {
    border-bottom: none;
  }

  @media (max-width: 640px) {
    padding: 12px 14px;
  }
`;

export const EmptyRow = styled.td`
  padding: 32px 20px;
  text-align: center;
  color: var(--text-soft);
`;
