# Secure Enquiry Release — V1.0.0

This branch is an isolated security implementation based on V6.9.0. It does not change the V6.9.0 baseline or the `main` branch.

## Scope

- Contact enquiries and admission enquiries only.
- No parent-feedback submissions, document uploads, parent accounts, or public enquiry-reading interface.
- The public browser sends form data only to the same-origin Next.js endpoint.
- The Next.js endpoint proxies to the Supabase Edge Function using a server-only shared secret.
- The Edge Function verifies the configured CAPTCHA provider server-side, then inserts a minimal record into Supabase.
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
   │  Provider-specific CAPTCHA verification
   │  (currently Turnstile Siteverify)
   ▼
Supabase Postgres: public.enquiries
```

The CAPTCHA token is short-lived and single-use. It is never stored. Child names and enquiry details are submitted only after successful server-side verification by the configured provider.

## 1. CAPTCHA provider configuration

This application uses a provider-independent CAPTCHA interface.

The currently implemented provider is Cloudflare Turnstile.
Google reCAPTCHA is a planned alternative and is not yet implemented.

### Current provider: Cloudflare Turnstile

1. In Cloudflare, create a managed Turnstile widget for the website.
2. Add the exact production hostnames to the widget allowlist.
3. Keep the Site Key for the browser and the Secret Key exclusively in Supabase Edge Function secrets.
4. The widget action used by this implementation is `submit_enquiry`.
5. Configure a separate development widget/site key for localhost testing.
6. Do not use production secrets in local development.

### Provider configuration

The browser-side provider is selected using:

`NEXT_PUBLIC_CAPTCHA_PROVIDER=turnstile`

The server-side provider is selected using the Supabase Edge Function secret:

`CAPTCHA_PROVIDER=turnstile`

Both settings must match.

The Edge Function independently selects and verifies the configured provider. The browser cannot choose or override the server-side provider.

The current supported provider is `turnstile`. Unsupported provider values fail closed.

### Common token handling

The browser sends the CAPTCHA response using the generic `captchaToken` field.

The Supabase Edge Function verifies that token using the configured provider. The token is never stored in the enquiry database.

### Future Google reCAPTCHA support

Google reCAPTCHA can be introduced as another provider adapter without changing the enquiry form, Next.js API route, database schema or enquiry processing flow.

Google reCAPTCHA must not be selected in production until its frontend widget, server-side verification, environment settings, CSP requirements and security tests have been implemented and validated.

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
supabase secrets set CAPTCHA_PROVIDER=turnstile TURNSTILE_SECRET_KEY=<turnstile-secret-key> CAPTCHA_ALLOWED_HOSTNAMES=<host1,host2> ENQUIRY_PROXY_SECRET=<generated-random-secret>
```

Supabase provides `SUPABASE_URL` and its secret API-key environment variable to Edge Functions. This function reads the current `SUPABASE_SECRET_KEYS` dictionary's `default` key, with a fallback to the legacy `SUPABASE_SERVICE_ROLE_KEY`. With the newer `sb_secret_...` key, it sends the key in the `apikey` header only; the legacy JWT service-role key is also sent as a Bearer token. Never expose either key to browser code.

## 4. Next.js environment variables

Copy `.env.example` to `.env.local` and set:

- `SUPABASE_FUNCTION_URL`: the deployed `submit-enquiry` function URL.
- `ENQUIRY_PROXY_SECRET`: the same random proxy secret configured in Supabase.
- `ENQUIRY_ALLOWED_ORIGINS`: exact origins including protocol, comma-separated.
- `NEXT_PUBLIC_CAPTCHA_PROVIDER`: the browser CAPTCHA provider. Currently use `turnstile`.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: the public Turnstile Site Key.

The browser provider must match the `CAPTCHA_PROVIDER` setting in Supabase.

The following settings must remain exclusively in Supabase Edge Function secrets:

- `CAPTCHA_PROVIDER`
- `TURNSTILE_SECRET_KEY`
- `CAPTCHA_ALLOWED_HOSTNAMES`
- `ENQUIRY_PROXY_SECRET`

Never expose server-side secrets through `NEXT_PUBLIC_` variables or commit real credentials.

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
