import styled, { css } from "styled-components";

export const StockBadge = styled.span<{ $low: boolean }>`
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;

  ${({ $low }) =>
    $low
      ? css`
          background: var(--warning-soft);
          color: var(--warning);
        `
      : css`
          background: var(--success-soft);
          color: var(--success);
        `}
`;
