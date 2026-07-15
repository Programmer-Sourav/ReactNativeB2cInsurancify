# Brisk Whitelabel B2C Insurance Platform — React Native Edition

The same product (login, browse, buy, pay, claim insurance — whitelabelable
per tenant) as the two React web versions, rebuilt for mobile with
**Expo + React Native + Redux Toolkit + React Navigation**. It talks to the
**same Express backend** used by the CSR web version (`/server` here is that
backend plus a small set of mobile-specific additions — see below) so the
three apps can share one API and one database.

## What carries over unchanged

- **Redux Toolkit slices** (`auth`, `cart`, `claims`, `theme`, `insurance`) —
  copied over close to verbatim. Server data still lives in Redux (there's
  no RSC here either), same as the CSR web version.
- **Custom hooks** (`useAuth`, `useTheme`, `useInsuranceList`,
  `useInsuranceDetail`, `usePolicyPurchase`, `useClaims`,
  `usePremiumCalculator`) — same responsibilities, same shape. Components
  are still presentation-only (SRP).
- **Reads/writes API split** — `lib/api/reads/*` vs `lib/api/writes/*`,
  same pattern as both web versions.
- **Atomic design + composition** — atoms → molecules → organisms →
  `ScreenTemplate` (native equivalent of `PageTemplate`, still takes
  `children`/slot props).
- **Backend** — same Express app, same DB schema, same S3 pre-signing.

## What had to change for mobile, and why

### 1. Tokens: Keychain/Keystore instead of httpOnly cookies
`httpOnly` cookies exist to stop a page's *own* JavaScript (e.g. injected via
XSS) from reading a session token — that threat model is specific to
browsers rendering untrusted/mixed content. A React Native app doesn't
execute arbitrary third-party JS in the same way, so the standard mobile
pattern — and the one used here — is to store the JWT access/refresh tokens
in the OS-level encrypted keystore (`expo-secure-store`, backed by iOS
Keychain / Android Keystore) and attach the access token as an
`Authorization: Bearer <token>` header on each request, via
`lib/api/apiClient.js`. This is the mobile-equivalent security boundary:
the token never touches app-readable storage like AsyncStorage or a JS
variable that a compromised dependency could exfiltrate at rest.

The shared backend's `requireAuth` middleware now accepts **either** a
cookie (web) **or** a Bearer header (mobile) — see
`server/middleware/requireAuth.js`. A small `server/routes/mobileAuth.routes.js`
issues tokens in the JSON body instead of a cookie, since a mobile client
has nowhere to receive a `Set-Cookie` header into a browser-style jar.

### 2. Tenant resolution: build-time config, not hostname
Web whitelabeling resolves the tenant from the request's domain because one
deployment serves many domains. A mobile app is normally **built and
published per tenant** (App Store/Play Store listing, icon, bundle ID all
differ per tenant anyway), so tenant identity is baked in at build time via
Expo config (`app.json`'s `extra.tenantKey`) and sent as an `x-tenant-key`
header on every request. `server/middleware/tenantResolver.js` now checks
that header first, falling back to hostname for the web clients.

### 3. Navigation & UI primitives
`react-router-dom` → `@react-navigation/native` (stack navigator).
`<div>/<button>/<input>/<ul>` → `View/Pressable/TextInput/FlatList`. Styling
moved from CSS variables (not supported in RN) to a small `styles/theme.js`
helper that turns the fetched tenant theme into `StyleSheet`-compatible
color/font values, consumed the same way components consumed CSS vars
before.

### 4. No SEO layer
Not applicable to a native app shell — dropped `Seo`/`react-helmet-async`
and the sitemap/robots generation entirely.

## Adding a new tenant (whitelabel clone)

1. Add `server/config/themes/<tenant>.theme.json` (same file the web apps use).
2. Set `extra.tenantKey` in this app's `app.json` to that theme key.
3. Set the tenant's app icon/name/bundle id in `app.json`.
4. Build & submit — no component code changes required.

## Run it

```bash
# Terminal 1 — shared API (same one the CSR web app uses)
cd server && npm install && npm run dev

# Terminal 2 — Expo app
npm install
npx expo start
```
