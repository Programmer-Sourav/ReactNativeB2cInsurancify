import defaultTheme from "../config/themes/default.theme.json" assert { type: "json" };
import acmeTheme from "../config/themes/acme-insurance.theme.json" assert { type: "json" };

const THEMES = { default: defaultTheme, "acme-insurance": acmeTheme };
const DOMAIN_TO_THEME = {
  "localhost:5173": "default", // Vite dev server (web client)
  "localhost": "default",
  "acme-insurance.example.com": "acme-insurance"
};

export function resolveThemeKeyFromHost(host = "") {
  return DOMAIN_TO_THEME[host] || "default";
}

/** Mobile clients send their build-time tenant key directly — no host guessing needed. */
export function resolveThemeKeyFromHeader(headerValue) {
  return THEMES[headerValue] ? headerValue : null;
}

export function loadTheme(themeKey) {
  return THEMES[themeKey] || THEMES.default;
}
