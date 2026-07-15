import { Router } from "express";
import bcryptCompare from "../lib/auth/passwordMock.js";
import { findUserByEmail } from "../lib/api/writes/auth.writes.js";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../lib/auth/jwt.js";

const router = Router();

/**
 * POST /api/mobile/auth/login — mobile equivalent of /api/auth/login.
 * Returns both tokens in the JSON body (no Set-Cookie) because a mobile
 * client has no browser cookie jar to receive one into. The RN app stores
 * these in the OS Keychain/Keystore via expo-secure-store (see the native
 * app's lib/auth/tokenStorage.js) rather than in a cookie — see that app's
 * README for the full rationale on why this differs from the web flow.
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail({ tenantId: req.tenantThemeKey, email });
  if (!user || !(await bcryptCompare(password, user.password_hash))) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const accessToken = signAccessToken({ userId: user.id, tenantId: req.tenantThemeKey });
  const refreshToken = signRefreshToken({ userId: user.id, tenantId: req.tenantThemeKey, tokenVersion: 1 });

  res.json({ email: user.email, accessToken, refreshToken });
});

/** POST /api/mobile/auth/refresh — client sends the refresh token explicitly (no cookie to read it from). */
router.post("/refresh", (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) return res.status(401).json({ error: "No refresh token" });
  try {
    const payload = verifyRefreshToken(refreshToken);
    const accessToken = signAccessToken({ userId: payload.sub, tenantId: payload.tenantId });
    res.json({ accessToken });
  } catch {
    res.status(401).json({ error: "Invalid refresh token" });
  }
});

export default router;
