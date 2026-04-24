import styled from "styled-components";

export const HeaderWrap = styled.header`
  height: var(--header-height);
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  gap: 24px;

  @media (max-width: 768px) {
    padding: 0 12px;
    gap: 8px;
  }
`;

export const MenuButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: var(--radius-md);
    background: var(--surface);
    border: 1px solid var(--border);
    cursor: pointer;
    flex-shrink: 0;

    &:hover {
      background: var(--surface-2);
    }
  }
`;

export const SearchBlock = styled.label`
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 10px 14px;
  flex: 1;
  max-width: 520px;
  min-width: 0;

  &:focus-within {
    border-color: var(--primary);
  }

  @media (max-width: 480px) {
    display: none;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text);
  font-size: 14px;

  &::placeholder {
    color: var(--text-soft);
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;

  @media (max-width: 768px) {
    gap: 6px;
  }
`;

export const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--surface);
  border: 1px solid var(--border);
  transition: background 0.15s ease;
  flex-shrink: 0;

  &:hover {
    background: var(--surface-2);
  }
`;

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  @media (max-width: 480px) {
    display: none;
  }
`;
