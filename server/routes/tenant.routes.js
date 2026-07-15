import { Router } from "express";
import { loadTheme } from "../lib/theme.js";

const router = Router();

/** GET /api/tenant/theme — the CSR app calls this once on boot (see src/store/slices/themeSlice.js). */
router.get("/theme", (req, res) => {
  res.json(loadTheme(req.tenantThemeKey));
});

export default router;
