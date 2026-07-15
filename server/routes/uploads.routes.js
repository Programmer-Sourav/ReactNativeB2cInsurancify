import { Router } from "express";
import { createUploadUrl } from "../lib/s3/s3Client.js";

const router = Router();

/** POST /api/uploads/presign — browser uploads KYC/claim docs directly to S3. */
router.post("/presign", async (req, res) => {
  const { fileName, contentType } = req.body;
  const key = `uploads/${Date.now()}-${fileName}`;
  const { url, key: namespacedKey } = await createUploadUrl({ tenantId: req.tenantThemeKey, key, contentType });
  res.json({ uploadUrl: url, key: namespacedKey });
});

export default router;
