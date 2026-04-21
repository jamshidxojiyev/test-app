import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../../../store";
import { logoutSlice, selectUser } from "../../../../store/slices/authSlice";
import { IconBell, IconLogout, IconSearch, IconUser } from "../../../../assets";
import {
  HeaderWrap,
  SearchBlock,
  SearchInput,
  Actions,
  IconButton,
  Avatar,
} from "./styles.s";

const Header: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector(selectUser);

  const handleLogout = () => {
    dispatch(logoutSlice());
    navigate("/login", { replace: true });
  };

  return (
    <HeaderWrap>
      <SearchBlock>
        <IconSearch size={18} color="#6b7896" />
        <SearchInput placeholder="Qidirish..." />
      </SearchBlock>
      <Actions>
        <IconButton aria-label="Bildirishnomalar">
          <IconBell size={20} color="#9aa7c2" />
        </IconButton>
        <Avatar title={user?.email ?? "Foydalanuvchi"}>
          <IconUser size={18} color="#ffffff" />
        </Avatar>
        <IconButton onClick={handleLogout} aria-label="Chiqish">
          <IconLogout size={20} color="#9aa7c2" />
        </IconButton>
      </Actions>
    </HeaderWrap>
  );
};

export default Header;
