import { RootState, useAppSelector } from "../store";

export const useRoutesHook = () => {
  const token = useAppSelector((state: RootState) => state.auth.token);
  const user = useAppSelector((state: RootState) => state.auth.user);

  return !!(token && user);
};
