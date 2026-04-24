import { createContext, useContext } from "react";

export interface LayoutContextValue {
  sidebarOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
}

export const LayoutContext = createContext<LayoutContextValue>({
  sidebarOpen: false,
  openSidebar: () => {},
  closeSidebar: () => {},
});

export const useLayout = () => useContext(LayoutContext);
