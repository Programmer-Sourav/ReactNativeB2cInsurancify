import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

import { tenantResolver } from "./middleware/tenantResolver.js";
import tenantRoutes from "./routes/tenant.routes.js";
import authRoutes from "./routes/auth.routes.js";
import mobileAuthRoutes from "./routes/mobileAuth.routes.js";
import insuranceRoutes from "./routes/insurance.routes.js";
import policiesRoutes from "./routes/policies.routes.js";
import claimsRoutes from "./routes/claims.routes.js";
import uploadsRoutes from "./routes/uploads.routes.js";

/**
 * One backend serves three frontends: the RSC web app talks to it as its
 * own API layer conceptually (see that project's docs), the CSR web app
 * and this React Native app both hit these same Express routes — CSR via
 * httpOnly cookies, native via Bearer tokens (see requireAuth.js).
 */
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
    credentials: true
  })
);
app.use(tenantResolver);

app.use("/api/tenant", tenantRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/mobile/auth", mobileAuthRoutes);
app.use("/api/insurance", insuranceRoutes);
app.use("/api/policies", policiesRoutes);
app.use("/api/claims", claimsRoutes);
app.use("/api/uploads", uploadsRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Brisk API listening on :${PORT}`));
