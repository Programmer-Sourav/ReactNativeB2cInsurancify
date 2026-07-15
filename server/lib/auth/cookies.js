const isProd = process.env.NODE_ENV === "production";

export const ACCESS_COOKIE_NAME = "brisk_access_token";
export const REFRESH_COOKIE_NAME = "brisk_refresh_token";

export function accessTokenCookieOptions() {
  return { httpOnly: true, secure: isProd, sameSite: "strict", path: "/", maxAge: 1000 * 60 * 15 };
}

export function refreshTokenCookieOptions() {
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: "strict",
    path: "/api/auth",
    maxAge: 1000 * 60 * 60 * 24 * 30
  };
}

export function expiredCookieOptions(basePath = "/") {
  return { httpOnly: true, secure: isProd, sameSite: "strict", path: basePath, maxAge: 0 };
}
