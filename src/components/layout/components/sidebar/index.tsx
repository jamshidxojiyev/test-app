import { FC } from "react";
import { navLinks } from "../../../../constants/nav";
import { IconClose } from "../../../../assets";
import { useLayout } from "../../context";
import {
  Backdrop,
  CloseButton,
  NavItem,
  SidebarBrand,
  SidebarHeader,
  SidebarNav,
  SidebarWrap,
} from "./styles.s";

const Sidebar: FC = () => {
  const { sidebarOpen, closeSidebar } = useLayout();

  return (
    <>
      <Backdrop $visible={sidebarOpen} onClick={closeSidebar} />
      <SidebarWrap $open={sidebarOpen}>
        <SidebarHeader>
          <SidebarBrand>Inventar</SidebarBrand>
          <CloseButton
            type="button"
            aria-label="Menyuni yopish"
            onClick={closeSidebar}
          >
            <IconClose size={20} color="currentColor" />
          </CloseButton>
        </SidebarHeader>
        <SidebarNav>
          {navLinks.map(({ key, path, name, Icon }) => (
            <NavItem key={key} to={path} onClick={closeSidebar}>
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
    </>
  );
};

export default Sidebar;
