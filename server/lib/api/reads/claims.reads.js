import { query } from "../../db/db.js";

export async function listClaimsForUser({ userId }) {
  const { rows } = await query(
    `SELECT c.*, p.policy_number
     FROM claims c JOIN policies p ON p.id = c.policy_id
     WHERE p.user_id = $1 ORDER BY c.created_at DESC`,
    [userId]
  );
  return rows;
}
