import { apiRequest } from "../apiClient";

export async function submitClaimRequest({ policyId, incidentDesc, amountClaimed, documentS3Keys }) {
  const res = await apiRequest("/api/claims", {
    method: "POST",
    body: JSON.stringify({ policyId, incidentDesc, amountClaimed, documentS3Keys })
  });
  if (!res.ok) throw new Error("Claim submission failed");
  return res.json();
}
