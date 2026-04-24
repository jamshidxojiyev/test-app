import type { FC } from "react";
import {
  IconArrowDown,
  IconBox,
  IconCart,
  IconDashboard,
  IconSettings,
} from "../assets";

interface NavLinkConfig {
  key: string;
  path: string;
  name: string;
  Icon: FC<{ size?: number; color?: string }>;
}

export const navLinks: NavLinkConfig[] = [
  { key: "home", path: "/home", name: "Bosh sahifa", Icon: IconDashboard },
  { key: "products", path: "/products", name: "Mahsulotlar", Icon: IconBox },
  { key: "income", path: "/income", name: "Kirim", Icon: IconArrowDown },
  { key: "sales", path: "/sales", name: "Sotuv", Icon: IconCart },
  { key: "settings", path: "/settings", name: "Sozlamalar", Icon: IconSettings },
];
