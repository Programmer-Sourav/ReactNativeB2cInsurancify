import { query } from "../../db/db.js";

export async function fileClaim({ policyId, incidentDesc, amountClaimed, documentS3Keys }) {
  const { rows } = await query(
    `INSERT INTO claims (policy_id, status, incident_desc, amount_claimed, document_s3_keys, created_at)
     VALUES ($1, 'SUBMITTED', $2, $3, $4, now()) RETURNING id, status, created_at`,
    [policyId, incidentDesc, amountClaimed, documentS3Keys]
  );
  return rows[0];
}
