/**
 * React Native has no CSS variables, so this turns the fetched tenant
 * theme JSON into a plain JS object components can reference directly
 * (e.g. `theme.colors.primary`) — the RN equivalent of the web versions'
 * CSS-variable injection. A sensible default is exported for the brief
 * window before the theme has loaded, so screens don't need null-checks
 * everywhere.
 */
export const fallbackTheme = {
  tenantName: "Brisk Insurance",
  colors: {
    primary: "#1E3A8A",
    primaryContrast: "#FFFFFF",
    secondary: "#F59E0B",
    background: "#FFFFFF",
    surface: "#F7F8FA",
    text: "#111827",
    muted: "#6B7280",
    success: "#16A34A",
    danger: "#DC2626"
  },
  copy: { tagline: "Insurance that just makes sense.", ctaBuy: "Get Covered" }
};

export function withFallback(theme) {
  return theme || fallbackTheme;
}
