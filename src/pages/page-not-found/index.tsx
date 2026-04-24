import React from "react";
import { Code, Home, Wrap } from "./index.s";
import { Row } from "gcs-flexbox";

const PageNotFound: React.FC = () => {
  return (
    <Wrap>
      <Code>404</Code>
      <Row>Sahifa topilmadi</Row>
      <Home to="/home">Bosh sahifaga qaytish</Home>
    </Wrap>
  );
};

export default PageNotFound;
