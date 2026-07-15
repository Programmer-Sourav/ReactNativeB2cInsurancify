import { Router } from "express";
import bcryptCompare from "../lib/auth/passwordMock.js";
import { findUserByEmail } from "../lib/api/writes/auth.writes.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken, verifyAccessToken } from "../lib/auth/jwt.js";
import {
  ACCESS_COOKIE_NAME,
  REFRESH_COOKIE_NAME,
  accessTokenCookieOptions,
  refreshTokenCookieOptions,
  expiredCookieOptions
} from "../lib/auth/cookies.js";

const router = Router();

/** POST /api/auth/login — sets httpOnly/Secure/SameSite=Strict cookies, never returns a token in JSON. */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail({ tenantId: req.tenantThemeKey, email });
  if (!user || !(await bcryptCompare(password, user.password_hash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const accessToken = signAccessToken({ userId: user.id, tenantId: req.tenantThemeKey });
  const refreshToken = signRefreshToken({ userId: user.id, tenantId: req.tenantThemeKey, tokenVersion: 1 });

  res.cookie(ACCESS_COOKIE_NAME, accessToken, accessTokenCookieOptions());
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshTokenCookieOptions());
  res.json({ email: user.email });
});

/** POST /api/auth/logout */
router.post("/logout", (req, res) => {
  res.cookie(ACCESS_COOKIE_NAME, "", expiredCookieOptions("/"));
  res.cookie(REFRESH_COOKIE_NAME, "", expiredCookieOptions("/api/auth"));
  res.json({ ok: true });
});

/** POST /api/auth/refresh — silently mints a new access token (FR-1.3). */
router.post("/refresh", (req, res) => {
  const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME];
  if (!refreshToken) return res.status(401).json({ error: "No refresh token" });
  try {
    const payload = verifyRefreshToken(refreshToken);
    const accessToken = signAccessToken({ userId: payload.sub, tenantId: payload.tenantId });
    res.cookie(ACCESS_COOKIE_NAME, accessToken, accessTokenCookieOptions());
    res.json({ ok: true });
  } catch {
    res.status(401).json({ error: "Invalid refresh token" });
  }
});

/**
 * GET /api/auth/me — both the CSR web app and the native app call this on
 * boot to know if a session already exists. Accepts a cookie (web) or a
 * Bearer header (mobile), same dual-transport support as requireAuth.
 */
router.get("/me", (req, res) => {
  const bearer = req.get("authorization")?.replace(/^Bearer\s+/i, "");
  const token = bearer || req.cookies?.[ACCESS_COOKIE_NAME];
  if (!token) return res.status(401).json({ error: "Unauthorized" });
  try {
    const payload = verifyAccessToken(token);
    res.json({ userId: payload.sub });
  } catch {
    res.status(401).json({ error: "Invalid session" });
  }
});

export default router;
