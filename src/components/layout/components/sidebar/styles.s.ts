import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const Backdrop = styled.div<{ $visible: boolean }>`
  display: none;

  @media (max-width: 768px) {
    display: ${({ $visible }) => ($visible ? "block" : "none")};
    position: fixed;
    inset: 0;
    background: rgba(5, 10, 22, 0.5);
    z-index: 900;
  }
`;

export const SidebarWrap = styled.aside<{ $open: boolean }>`
  width: var(--sidebar-width);
  min-width: var(--sidebar-width);
  height: 100vh;
  background: var(--bg-elevated);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 20px 16px;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    left: 0;
    z-index: 950;
    transform: translateX(${({ $open }) => ($open ? "0" : "-100%")});
    transition: transform 0.2s ease;
    box-shadow: ${({ $open }) =>
      $open ? "0 0 40px rgba(0, 0, 0, 0.35)" : "none"};
  }
`;

export const SidebarHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px 24px;
`;

export const SidebarBrand = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  padding: 8px 12px;
  letter-spacing: -0.01em;
`;

export const CloseButton = styled.button`
  display: none;

  @media (max-width: 768px) {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: var(--radius-sm);
    border: none;
    background: transparent;
    color: var(--text-muted);
    cursor: pointer;

    &:hover {
      background: var(--surface);
      color: var(--text);
    }
  }
`;

export const SidebarNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const NavItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: var(--radius-md);
  font-size: 14px;
  font-weight: 500;
  color: var(--text-muted);
  transition:
    background 0.15s ease,
    color 0.15s ease;

  &:hover {
    background: var(--surface);
    color: var(--text);
  }

  &.active {
    background: var(--primary);
    color: #ffffff;
  }
`;
