import { API_BASE_URL, TENANT_KEY } from "../../config/apiConfig";
import { saveTokens, clearTokens } from "../../auth/tokenStorage";
import { apiRequest } from "../apiClient";

/**
 * Mobile login hits /api/mobile/auth/login (tokens in the JSON body, no
 * cookie) rather than the web /api/auth/login used by the CSR app.
 */
export async function loginRequest({ email, password }) {
  const res = await fetch(`${API_BASE_URL}/api/mobile/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-tenant-key": TENANT_KEY },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error("Login failed");
  const data = await res.json();
  await saveTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return { email: data.email };
}

export async function logoutRequest() {
  await clearTokens();
}

export async function meRequest() {
  const res = await apiRequest("/api/auth/me");
  if (!res.ok) return null;
  return res.json();
}
