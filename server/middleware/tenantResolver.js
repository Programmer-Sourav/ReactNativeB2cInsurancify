import { resolveThemeKeyFromHost, resolveThemeKeyFromHeader } from "../lib/theme.js";

/**
 * Resolves the tenant for BOTH client types this API now serves:
 *  - Mobile (React Native): sends `x-tenant-key` directly (tenant is baked
 *    in at app-build time — see the native app's README).
 *  - Web (CSR React app): resolved from the request's Host/forwarded-host,
 *    same as before.
 * Mobile's explicit header takes priority since it's unambiguous; hostname
 * guessing is the fallback for browser clients that can't send it.
 */
export function tenantResolver(req, res, next) {
  const headerThemeKey = resolveThemeKeyFromHeader(req.get("x-tenant-key"));
  if (headerThemeKey) {
    req.tenantThemeKey = headerThemeKey;
    return next();
  }

  const host = req.get("x-forwarded-host") || req.get("host") || "localhost";
  req.tenantThemeKey = resolveThemeKeyFromHost(host);
  next();
}
