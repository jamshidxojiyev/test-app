import styled from "styled-components";

export const TabsBar = styled.div`
  display: flex;
  gap: 4px;
  padding: 4px;
  background: var(--surface-2);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  margin-top: 16px;
  width: fit-content;

  @media (max-width: 640px) {
    width: 100%;

    & > * {
      flex: 1;
    }
  }
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border: none;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  background: ${({ $active }) =>
    $active ? "var(--primary)" : "transparent"};
  color: ${({ $active }) =>
    $active ? "#ffffff" : "var(--text-muted)"};
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    color: ${({ $active }) => ($active ? "#ffffff" : "var(--text)")};
  }
`;

export const TabPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
`;
