import { API_BASE_URL, TENANT_KEY } from "../config/apiConfig";
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from "../auth/tokenStorage";

/**
 * Central fetch wrapper — every API call in the app goes through this, so
 * the Bearer-token attach + tenant header + silent-refresh-on-401 logic
 * exists exactly once. This is the mobile equivalent of the browser
 * automatically attaching httpOnly cookies to same-origin requests.
 */
async function rawRequest(path, options = {}, accessToken) {
  const headers = {
    "Content-Type": "application/json",
    "x-tenant-key": TENANT_KEY,
    ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    ...options.headers
  };
  return fetch(`${API_BASE_URL}${path}`, { ...options, headers });
}

async function tryRefresh() {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) return null;

  const res = await fetch(`${API_BASE_URL}/api/mobile/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-tenant-key": TENANT_KEY },
    body: JSON.stringify({ refreshToken })
  });
  if (!res.ok) return null;

  const data = await res.json();
  await saveTokens({ accessToken: data.accessToken, refreshToken });
  return data.accessToken;
}

export async function apiRequest(path, options = {}) {
  let accessToken = await getAccessToken();
  let res = await rawRequest(path, options, accessToken);

  if (res.status === 401) {
    accessToken = await tryRefresh();
    if (!accessToken) {
      await clearTokens();
      throw new Error("Session expired");
    }
    res = await rawRequest(path, options, accessToken);
  }

  return res;
}
