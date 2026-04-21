import { AuthUser, RootState, useAppSelector } from "../store";

export const useRoutesHook = () => {
  const userData: AuthUser | null = useAppSelector(
    (state: RootState) => state.auth.user,
  );

  return userData?.email && userData?.password;
};
