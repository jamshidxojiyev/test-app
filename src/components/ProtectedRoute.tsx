import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "../store";
import { selectUser } from "../store/slices/authSlice";

interface IProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<IProtectedRouteProps> = ({ children }) => {
  const user = useAppSelector(selectUser);
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
};

export default ProtectedRoute;
