import styled, { css } from "styled-components";

export type TIconButtonTone = "default" | "primary" | "danger" | "success";
export type TIconButtonSize = "sm" | "md" | "lg";

type Props = {
  $tone?: TIconButtonTone;
  $size?: TIconButtonSize;
};

const sizeStyles = {
  sm: css`
    width: 28px;
    height: 28px;
  `,
  md: css`
    width: 34px;
    height: 34px;
  `,
  lg: css`
    width: 40px;
    height: 40px;
  `,
};

const toneStyles = {
  default: css`
    color: var(--text-muted);
    &:hover:not(:disabled) {
      background: var(--surface-2);
      color: var(--text);
    }
  `,
  primary: css`
    color: var(--primary);
    &:hover:not(:disabled) {
      background: var(--primary-soft);
    }
  `,
  danger: css`
    color: var(--danger);
    &:hover:not(:disabled) {
      background: var(--danger-soft);
    }
  `,
  success: css`
    color: var(--success);
    &:hover:not(:disabled) {
      background: var(--success-soft);
    }
  `,
};

export const IconButton = styled.button<Props>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-sm);
  cursor: pointer;
  outline: none;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;

  ${({ $size }) => sizeStyles[($size ?? "md") as TIconButtonSize]};
  ${({ $tone }) => toneStyles[($tone ?? "default") as TIconButtonTone]};

  &:focus-visible {
    box-shadow: 0 0 0 3px var(--primary-soft);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
