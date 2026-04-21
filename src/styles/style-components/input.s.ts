import styled, { css } from "styled-components";

const baseField = css`
  width: 100%;
  padding: 12px 14px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  color: var(--text);
  font-size: 14px;
  outline: none;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px var(--primary-soft);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const Input = styled.input`
  ${baseField};

  &::placeholder {
    color: var(--text-soft);
  }
`;

export const Select = styled.select`
  ${baseField};
  cursor: pointer;
  appearance: none;
  background-image: linear-gradient(
      45deg,
      transparent 50%,
      var(--text-muted) 50%
    ),
    linear-gradient(135deg, var(--text-muted) 50%, transparent 50%);
  background-position:
    calc(100% - 18px) 50%,
    calc(100% - 13px) 50%;
  background-size:
    5px 5px,
    5px 5px;
  background-repeat: no-repeat;
  padding-right: 32px;
`;

export const Textarea = styled.textarea`
  ${baseField};
  min-height: 96px;
  resize: vertical;
  font-family: inherit;

  &::placeholder {
    color: var(--text-soft);
  }
`;
