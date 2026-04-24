import { FC } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector, useLogoutMutation } from "../../../../store";
import { logoutSlice, selectUser } from "../../../../store/slices/authSlice";
import {
  IconBell,
  IconLogout,
  IconMenu,
  IconMoon,
  IconSearch,
  IconSun,
  IconUser,
} from "../../../../assets";
import { useTheme } from "../../../../hooks";
import { useLayout } from "../../context";
import {
  Actions,
  Avatar,
  HeaderWrap,
  IconButton,
  MenuButton,
  SearchBlock,
  SearchInput,
} from "./styles.s";

const Header: FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);
  const { theme, toggleTheme } = useTheme();
  const { openSidebar } = useLayout();
  const [logout] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch {
      // ignore network errors — token is cleared locally regardless
    }
    dispatch(logoutSlice());
    navigate("/login", { replace: true });
  };

  return (
    <HeaderWrap>
      <MenuButton
        type="button"
        aria-label="Menyuni ochish"
        onClick={openSidebar}
      >
        <IconMenu size={20} color="var(--text-muted)" />
      </MenuButton>
      <SearchBlock>
        <IconSearch size={18} color="var(--text-soft)" />
        <SearchInput placeholder="Qidirish..." />
      </SearchBlock>
      <Actions>
        <IconButton
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
        >
          {theme === "dark" ? (
            <IconSun size={20} color="var(--text-muted)" />
          ) : (
            <IconMoon size={20} color="var(--text-muted)" />
          )}
        </IconButton>
        <IconButton aria-label="Bildirishnomalar">
          <IconBell size={20} color="var(--text-muted)" />
        </IconButton>
        <Avatar title={user?.name ?? user?.email ?? "Foydalanuvchi"}>
          <IconUser size={18} color="#ffffff" />
        </Avatar>
        <IconButton onClick={handleLogout} aria-label="Chiqish">
          <IconLogout size={20} color="var(--text-muted)" />
        </IconButton>
      </Actions>
    </HeaderWrap>
  );
};

export default Header;
