import type { FC } from "react";
import {
  HomePage,
  IncomePage,
  LoginPage,
  ProductsPage,
  SalesPage,
  SettingsPage,
} from "../pages";

export interface RouteLinkProps {
  key: string;
  path: string;
  component: FC;
}

export const authRoutes: RouteLinkProps[] = [
  { key: "login", path: "/login", component: LoginPage },
];

export const mainRoutes: RouteLinkProps[] = [
  { key: "home", path: "/home", component: HomePage },
  { key: "products", path: "/products", component: ProductsPage },
  { key: "income", path: "/income", component: IncomePage },
  { key: "sales", path: "/sales", component: SalesPage },
  { key: "settings", path: "/settings", component: SettingsPage },
];
