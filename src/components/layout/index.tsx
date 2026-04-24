import { FC, useCallback, useMemo, useState } from "react";
import { ILayoutProps } from "./index.d";
import { Sidebar, Header } from "./components";
import { LayoutWrap, Main, Content } from "./styles.s";
import { LayoutContext } from "./context";

const Layout: FC<ILayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar = useCallback(() => setSidebarOpen(true), []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  const value = useMemo(
    () => ({ sidebarOpen, openSidebar, closeSidebar }),
    [sidebarOpen, openSidebar, closeSidebar],
  );

  return (
    <LayoutContext.Provider value={value}>
      <LayoutWrap>
        <Sidebar />
        <Main>
          <Header />
          <Content>{children}</Content>
        </Main>
      </LayoutWrap>
    </LayoutContext.Provider>
  );
};

export default Layout;
