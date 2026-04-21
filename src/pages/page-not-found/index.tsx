import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Wrap = styled.div`
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: var(--text);
`;

const Code = styled.div`
  font-size: 72px;
  font-weight: 700;
  color: var(--primary);
`;

const Home = styled(Link)`
  padding: 10px 18px;
  border-radius: var(--radius-md);
  background: var(--primary);
  color: #fff;
  font-weight: 600;
  font-size: 14px;
`;

const PageNotFound: React.FC = () => {
  return (
    <Wrap>
      <Code>404</Code>
      <div>Sahifa topilmadi</div>
      <Home to="/home">Bosh sahifaga qaytish</Home>
    </Wrap>
  );
};

export default PageNotFound;
