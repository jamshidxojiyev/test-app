import styled from "styled-components";
import { NavLink } from "react-router-dom";

export const SidebarWrap = styled.aside`
  width: var(--sidebar-width);
  min-width: var(--sidebar-width);
  height: 100vh;
  background: var(--bg-elevated);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
`;

export const SidebarBrand = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: var(--text);
  padding: 8px 12px 24px;
  letter-spacing: -0.01em;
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
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: var(--surface);
    color: var(--text);
  }

  &.active {
    background: var(--primary);
    color: #ffffff;
  }
`;
