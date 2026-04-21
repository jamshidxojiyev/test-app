import styled from "styled-components";

export const LayoutWrap = styled.div`
  display: flex;
  min-height: 100vh;
  background: var(--bg);
`;

export const Main = styled.main`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

export const Content = styled.div`
  padding: 24px 28px 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
