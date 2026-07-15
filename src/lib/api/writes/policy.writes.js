import { apiRequest } from "../apiClient";

export async function purchasePolicy(draft) {
  const res = await apiRequest("/api/policies", { method: "POST", body: JSON.stringify(draft) });
  if (!res.ok) throw new Error("Purchase failed");
  return res.json();
}

export async function presignUpload({ fileName, contentType }) {
  const res = await apiRequest("/api/uploads/presign", {
    method: "POST",
    body: JSON.stringify({ fileName, contentType })
  });
  if (!res.ok) throw new Error("Could not get upload URL");
  return res.json();
}
