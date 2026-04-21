import styled, { css } from "styled-components";

export type TButtonVariant = "primary" | "secondary" | "danger" | "ghost";
export type TButtonSize = "sm" | "md" | "lg";

type ButtonStyleProps = {
  $variant?: TButtonVariant;
  $size?: TButtonSize;
  $fullWidth?: boolean;
};

const sizeStyles = {
  sm: css`
    padding: 6px 12px;
    font-size: 13px;
  `,
  md: css`
    padding: 10px 16px;
    font-size: 14px;
  `,
  lg: css`
    padding: 12px 18px;
    font-size: 14px;
  `,
};

const variantStyles = {
  primary: css`
    background: var(--primary);
    color: #ffffff;
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      background: var(--primary-hover);
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px var(--primary-soft);
    }
  `,
  secondary: css`
    background: transparent;
    color: var(--text-muted);
    border: 1px solid var(--border);

    &:hover:not(:disabled) {
      background: var(--surface-2);
      color: var(--text);
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px var(--primary-soft);
    }
  `,
  danger: css`
    background: var(--danger);
    color: #ffffff;
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      filter: brightness(0.92);
    }

    &:focus-visible {
      box-shadow: 0 0 0 3px var(--danger-soft);
    }
  `,
  ghost: css`
    background: transparent;
    color: var(--text-muted);
    border: 1px solid transparent;

    &:hover:not(:disabled) {
      background: var(--surface-2);
      color: var(--text);
    }
  `,
};

export const Button = styled.button<ButtonStyleProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border-radius: var(--radius-md);
  font-weight: 600;
  cursor: pointer;
  outline: none;
  transition:
    background 0.15s ease,
    box-shadow 0.15s ease,
    color 0.15s ease,
    transform 0.05s ease;

  ${({ $size }) => sizeStyles[($size ?? "md") as TButtonSize]};
  ${({ $variant }) => variantStyles[($variant ?? "primary") as TButtonVariant]};
  ${({ $fullWidth }) =>
    $fullWidth &&
    css`
      width: 100%;
    `};

  &:active:not(:disabled) {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;
