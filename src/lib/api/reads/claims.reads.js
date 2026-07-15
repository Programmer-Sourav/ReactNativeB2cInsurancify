import { apiRequest } from "../apiClient";

export async function fetchClaims() {
  const res = await apiRequest("/api/claims");
  if (!res.ok) throw new Error("Failed to load claims");
  const data = await res.json();
  return data.claims;
}
