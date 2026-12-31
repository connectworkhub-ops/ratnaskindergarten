# Secure Enquiry Release — V1.0.0

This branch is an isolated security implementation based on V6.9.0. It does not change the V6.9.0 baseline or the `main` branch.

## Scope

- Contact enquiries and admission enquiries only.
- No parent-feedback submissions, document uploads, parent accounts, or public enquiry-reading interface.
- The public browser sends form data only to the same-origin Next.js endpoint.
- The Next.js endpoint proxies to the Supabase Edge Function using a server-only shared secret.
- The Edge Function validates Cloudflare Turnstile server-side, then inserts a minimal record into Supabase.
- Public and authenticated application roles have no access to the enquiry table.

## Request flow

```text
Browser form
   │  POST /api/enquiries (same-origin + Origin allowlist)
   ▼
Next.js API route
   │  server-only x-enquiry-proxy-secret
   ▼
Supabase Edge Function: submit-enquiry
   │  Cloudflare Siteverify (token, action, hostname)
   ▼
Supabase Postgres: public.enquiries
```

The Turnstile token is single-use and short-lived. It is not stored. Child names and enquiry details are submitted only after successful Siteverify validation.

## 1. Cloudflare Turnstile

1. In Cloudflare, create a managed Turnstile widget for the website.
2. Add the exact production hostnames to the widget allowlist (for example, the apex hostname and `www` hostname when both are used).
3. Keep the Site Key for the browser and the Secret Key for the Supabase Edge Function only.
4. The widget action used by this implementation is `submit_enquiry`.
5. Configure a separate development widget/site key for localhost testing. Do not use production secrets in local development.

## 2. Supabase project setup

Create or select the Supabase project, then link the local project:

```powershell
supabase login
supabase link --project-ref <your-project-ref>
supabase db push
```

The migration creates `public.enquiries`, enables RLS, revokes access from `anon` and `authenticated`, and grants insert permission only to `service_role`. No read policy is created.

Deploy the Edge Function:

```powershell
supabase functions deploy submit-enquiry
```

The function has `verify_jwt = false` because the browser does not call it directly and does not have a Supabase login. The function instead requires the private `x-enquiry-proxy-secret` supplied by the Next.js server route. Keep that route secret private and rotate it if it is ever exposed.

## 3. Generate and set the proxy secret

Generate a long random secret locally:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"
```

Use the same generated value for the Supabase Edge Function secret `ENQUIRY_PROXY_SECRET` and the Next.js server environment variable `ENQUIRY_PROXY_SECRET`. Do not commit it or paste it into source code.

Set the Supabase function secrets in the Supabase Dashboard (Edge Functions → Secrets) or with the CLI:

```powershell
supabase secrets set TURNSTILE_SECRET_KEY=<turnstile-secret-key> TURNSTILE_ALLOWED_HOSTNAMES=<host1,host2> ENQUIRY_PROXY_SECRET=<generated-random-secret>
```

Supabase provides `SUPABASE_URL` and its secret API-key environment variable to Edge Functions. This function reads the current `SUPABASE_SECRET_KEYS` dictionary's `default` key, with a fallback to the legacy `SUPABASE_SERVICE_ROLE_KEY`. With the newer `sb_secret_...` key, it sends the key in the `apikey` header only; the legacy JWT service-role key is also sent as a Bearer token. Never expose either key to browser code.

## 4. Next.js environment variables

Copy `.env.example` to `.env.local` and set:

- `SUPABASE_FUNCTION_URL`: the deployed `submit-enquiry` function URL.
- `ENQUIRY_PROXY_SECRET`: the same random proxy secret configured in Supabase.
- `ENQUIRY_ALLOWED_ORIGINS`: exact origins including protocol, comma-separated (for example `https://example.edu,https://www.example.edu`). Include `http://localhost:3000` only in local development.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: the public Turnstile Site Key.

Only the site key is public. All other values are server-side settings.

## 5. Cloudflare edge protection

Before production launch:

- Apply route-specific rate limiting to `POST /api/enquiries` at the active edge provider. If the production hostname is proxied through Cloudflare, configure a Cloudflare rate-limit rule for this path. If the site is hosted on Vercel, configure a Vercel Firewall rate-limit rule for this path instead; check the project's current plan and usage pricing before publishing a paid rule.
- Enable the appropriate managed WAF and bot protections at the chosen edge provider.
- Review security/firewall events after test submissions.
- Keep the exact hostnames consistent between Turnstile, the Next.js origin allowlist, and the deployed site.
- Do not assume Cloudflare is in the request path merely because Turnstile is being used; Turnstile works independently of Cloudflare proxying.

The application route already rejects missing/unapproved Origin headers, cross-site Fetch Metadata requests, non-JSON bodies and request bodies over 8 KB. Cloudflare rate limiting remains necessary because serverless in-memory limits are not reliable across instances.

## 6. Content Security Policy warning seen during V6.9.0 testing

Do not add broad `unsafe-inline` permissions just to silence console messages. First inspect the actual response headers in the browser Network panel:

- If the header is `Content-Security-Policy-Report-Only`, the browser is reporting policy violations without blocking those resources.
- If the header is enforced `Content-Security-Policy`, identify which platform/configuration added it and review the blocked resource before changing policy.

When an enforced policy is used, Cloudflare Turnstile needs `https://challenges.cloudflare.com` permitted in both `script-src` and `frame-src`. Prefer a nonce-based policy if a strict CSP is introduced. A nonce policy in Next.js can affect static rendering, so test the hosting/runtime implications before enabling it globally.

## 7. Local test and release checks

```powershell
npm ci
npm run dev
npm run build
```

Test both forms on desktop and mobile:

1. Submit with required fields missing — browser validation should stop the request.
2. Submit without completing Turnstile — no request should be sent.
3. Complete Turnstile and submit a valid admission enquiry — expect a success message and one row with `enquiry_type = 'admission'`.
4. Submit a valid contact enquiry — expect a success message and one row with `enquiry_type = 'contact'`.
5. Try a forged/expired/reused Turnstile token — the Edge Function must reject it.
6. Call the Edge Function without the private proxy header — expect HTTP 401.
7. Attempt to read `public.enquiries` using the anon key — access must be denied.
8. Check Cloudflare rate-limit and WAF events; verify legitimate submissions are not being challenged or blocked unexpectedly.

Do not announce the forms as live until all production secrets, the domain allowlist, the database migration, Edge Function deployment and the production build have been verified.

## 8. Remaining release decisions

- Confirm the final production domain and hosting provider.
- Add the production domain to the Cloudflare zone, Turnstile widget and exact origin allowlist.
- Confirm the school's privacy notice, consent wording and enquiry retention period before launch.
- Upgrade the Next.js 15 dependency to at least `15.5.31` before deploying this branch. The V6.9.0 lockfile currently resolves `15.5.29`, which predates the December 15, 2026 security release.
- Run `npm install next@15.5.31` in the project root, review the resulting changes to both `package.json` and `package-lock.json`, then commit both files together.
- Run `npm ci` and `npm run build` after the lockfile is synchronized.
