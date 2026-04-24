import { FC } from "react";
import { ToastContainer } from "react-toastify";
import { Router } from "./routes";

const App: FC = () => {
  return (
    <>
      <Router />
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
};

export default App;
