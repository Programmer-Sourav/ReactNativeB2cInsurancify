import { apiRequest } from "../apiClient";

export async function fetchTenantTheme() {
  const res = await apiRequest("/api/tenant/theme");
  if (!res.ok) throw new Error("Failed to load tenant theme");
  return res.json();
}
