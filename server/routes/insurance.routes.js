import { Router } from "express";
import { listInsuranceProducts, getInsuranceProductById } from "../lib/api/reads/insurance.reads.js";

const router = Router();

/** GET /api/insurance?category=&sort= — read-only, cacheable. */
router.get("/", async (req, res) => {
  const products = await listInsuranceProducts({
    tenantId: req.tenantThemeKey,
    category: req.query.category || undefined,
    sort: req.query.sort || undefined
  });
  res.json({ products });
});

/** GET /api/insurance/:id */
router.get("/:id", async (req, res) => {
  const product = await getInsuranceProductById({ tenantId: req.tenantThemeKey, productId: req.params.id });
  if (!product) return res.status(404).json({ error: "Not found" });
  res.json(product);
});

export default router;
