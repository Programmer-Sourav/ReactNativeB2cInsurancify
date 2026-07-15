import Constants from "expo-constants";

/**
 * Whitelabel tenant + API location are build-time config on mobile (see
 * README "Tenant resolution"), read from app.json's `extra` block instead
 * of resolved per-request like the web versions do.
 */
const extra = Constants.expoConfig?.extra || {};

export const API_BASE_URL = extra.apiBaseUrl || "http://localhost:4000";
export const TENANT_KEY = extra.tenantKey || "default";
