import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadTheme } from "@/store/slices/themeSlice";

/**
 * Fetches the tenant theme once on boot and reads it from Redux — the RN
 * equivalent of the CSR web hook, minus the CSS-variable step (React
 * Native has no CSS variables; components read `theme.colors.*` directly,
 * see styles/theme.js for the StyleSheet-friendly helper).
 */
export function useTheme() {
  const dispatch = useDispatch();
  const { config, status } = useSelector((s) => s.theme);

  useEffect(() => {
    if (status === "idle") dispatch(loadTheme());
  }, [status, dispatch]);

  return { theme: config, status };
}
