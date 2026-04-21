import React from "react";
import { navLinks } from "../../../../constants/nav";
import { SidebarWrap, SidebarBrand, SidebarNav, NavItem } from "./styles.s";

const Sidebar: React.FC = () => {
  return (
    <SidebarWrap>
      <SidebarBrand>Inventar</SidebarBrand>
      <SidebarNav>
        {navLinks.map(({ key, path, name, Icon }) => (
          <NavItem key={key} to={path}>
            {({ isActive }) => (
              <>
                <Icon size={20} color={isActive ? "#ffffff" : "#9aa7c2"} />
                <span>{name}</span>
              </>
            )}
          </NavItem>
        ))}
      </SidebarNav>
    </SidebarWrap>
  );
};

export default Sidebar;
