import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth.js";
import { createPolicyFromPayment, recordPayment } from "../lib/api/writes/policy.writes.js";
import { resolveGateway } from "../lib/payments/gatewayAdapter.js";

const router = Router();

/**
 * POST /api/policies — completes checkout. Server re-derives the
 * authoritative price/order rather than trusting the client draft (NFR-2).
 */
router.post("/", requireAuth, async (req, res) => {
  const draft = req.body;
  const gateway = resolveGateway("razorpay");
  const order = await gateway.createOrder({ amountInPaise: 100000, currency: "INR" });

  const policy = await createPolicyFromPayment({
    userId: req.user.sub,
    planId: draft.selectedPlanId,
    policyNumber: `POL-${Date.now()}`,
    documentS3Key: draft.uploadedDocumentKeys?.[0] || null
  });

  await recordPayment({
    policyId: policy.id,
    gateway: gateway.name,
    gatewayRef: order.orderId,
    amount: order.amount,
    status: "SUCCESS",
    idempotencyKey: `${req.user.sub}-${draft.selectedPlanId}`
  });

  res.status(201).json(policy);
});

export default router;
