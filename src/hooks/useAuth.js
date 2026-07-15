import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  checkStarted,
  checkFinished,
  loginStarted,
  loginSucceeded,
  loginFailed,
  loggedOut
} from "@/store/slices/authSlice";
import { loginRequest, logoutRequest, meRequest } from "@/lib/api/writes/auth.writes";

export function useAuth() {
  const dispatch = useDispatch();
  const { isAuthenticated, userEmail, status, bootChecked } = useSelector((s) => s.auth);

  useEffect(() => {
    if (bootChecked) return;
    dispatch(checkStarted());
    meRequest().then((me) => dispatch(checkFinished({ isAuthenticated: Boolean(me) })));
  }, [bootChecked, dispatch]);

  const login = useCallback(
    async (email, password) => {
      dispatch(loginStarted());
      try {
        const data = await loginRequest({ email, password });
        dispatch(loginSucceeded({ email: data.email }));
        return true;
      } catch {
        dispatch(loginFailed());
        return false;
      }
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    await logoutRequest();
    dispatch(loggedOut());
  }, [dispatch]);

  return { isAuthenticated, userEmail, status, bootChecked, login, logout };
}
