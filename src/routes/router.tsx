import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Layout, ProtectedRoute } from "../components";
import { PageNotFound } from "../pages";
import { authRoutes, mainRoutes } from "./routes";
import { useAppSelector } from "../store";
import { selectUser } from "../store/slices/authSlice";
import { useRoutesHook } from "../hooks";

const Router: React.FC = () => {
  const user = useAppSelector(selectUser);
  const auth = useRoutesHook();

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={user ? "/home" : "/login"} replace />}
      />

      {auth
        ? mainRoutes.map(({ key, path, component: Component }) => (
            <Route
              key={key}
              path={path}
              element={
                <ProtectedRoute>
                  <Layout>
                    <Component />
                  </Layout>
                </ProtectedRoute>
              }
            />
          ))
        : authRoutes.map(({ key, path, component: Component }) => (
            <Route
              key={key}
              path={path}
              element={user ? <Navigate to="/home" replace /> : <Component />}
            />
          ))}

      <Route
        path="*"
        element={
          user ? (
            <Layout>
              <PageNotFound />
            </Layout>
          ) : (
            <PageNotFound />
          )
        }
      />
    </Routes>
  );
};

export default Router;
