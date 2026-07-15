import { verifyAccessToken } from "../lib/auth/jwt.js";
import { ACCESS_COOKIE_NAME } from "../lib/auth/cookies.js";

/**
 * Accepts EITHER an httpOnly cookie (web) OR an `Authorization: Bearer`
 * header (mobile) — see the native app's README for why mobile uses
 * Keychain/Keystore + Bearer instead of a cookie. Both client types hit
 * the same downstream routes (policies, claims), so this is the one place
 * that needs to know both auth transports exist.
 */
export function requireAuth(req, res, next) {
  const bearer = req.get("authorization")?.replace(/^Bearer\s+/i, "");
  const cookieToken = req.cookies?.[ACCESS_COOKIE_NAME];
  const token = bearer || cookieToken;

  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    req.user = verifyAccessToken(token);
    next();
  } catch {
    return res.status(401).json({ error: "Invalid session" });
  }
}
