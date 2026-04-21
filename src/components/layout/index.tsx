import React from "react";
import { ILayoutProps } from "./index.d";
import { Sidebar, Header } from "./components";
import { LayoutWrap, Main, Content } from "./styles.s";

const Layout: React.FC<ILayoutProps> = ({ children }) => {
  return (
    <LayoutWrap>
      <Sidebar />
      <Main>
        <Header />
        <Content>{children}</Content>
      </Main>
    </LayoutWrap>
  );
};

export default Layout;
