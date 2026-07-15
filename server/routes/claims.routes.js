import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { listClaimsForUser } from "../lib/api/reads/claims.reads.js";
import { fileClaim } from "../lib/api/writes/claims.writes.js";

const router = Router();

/** GET /api/claims — the logged-in user's claim history (FR-5.1). */
router.get("/", requireAuth, async (req, res) => {
  const claims = await listClaimsForUser({ userId: req.user.sub });
  res.json({ claims });
});

/** POST /api/claims — file a new claim (FR-5.2). */
router.post("/", requireAuth, async (req, res) => {
  const { policyId, incidentDesc, amountClaimed, documentS3Keys } = req.body;
  const claim = await fileClaim({ policyId, incidentDesc, amountClaimed, documentS3Keys });
  res.status(201).json(claim);
});

export default router;
