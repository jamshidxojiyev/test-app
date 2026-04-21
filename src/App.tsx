import React from "react";
import { ToastContainer } from "react-toastify";
import { Router } from "./routes";
import "react-toastify/dist/ReactToastify.css";

const App: React.FC = () => {
  return (
    <>
      <Router />
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </>
  );
};

export default App;
