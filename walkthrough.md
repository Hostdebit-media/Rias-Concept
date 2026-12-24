# RIAS Concept — Walkthrough & Security Review

## Security Summary

The application underwent a focused code review and server-side hardening pass covering input handling, anti-spam protection, HTTP security headers, privacy logging, and external webhook safety.

### Protections Implemented
- **Server-side validation & sanitization** (`server.ts`): Enforces strict required fields (`name`, `company`, `email`), email format regex, explicit privacy consent (`consent === true`), `32kb` JSON body limit, control-character/CRLF stripping, and strict service normalization (`marquage`, `signaletique`, `plans`, `global`, `autre`).
- **Anti-spam & abuse protection** (`server.ts`, `src/components/ContactForm.tsx`): Dual-key honeypot silent drop (`website_url` and `honeypot` returning HTTP `200` with `accepted: false`) plus sliding-window per-IP rate limiting (8 requests / 15 minutes → HTTP `429`).
- **Honest delivery state (no false success)** (`server.ts`, `src/components/ContactForm.tsx`): When `RESEND_API_KEY` / `CONTACT_TO_EMAIL` or `LEAD_WEBHOOK_URL` are not configured, the API returns HTTP `503` (`DELIVERY_NOT_CONFIGURED`) and the UI renders direct pre-filled `mailto:`, `tel:`, and WhatsApp alternatives.
- **Outbound request & credential safety** (`server.ts`, `.env.example`): All provider credentials remain server-side (`process.env`). Optional `LEAD_WEBHOOK_URL` enforces HTTPS and blocks localhost, loopback, `.local`, cloud metadata (`169.254.169.254`), and private RFC1918 IP ranges.
- **Security & cache headers** (`server.ts`, `public/_headers`): Disables `X-Powered-By`, sets `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`, and `X-DNS-Prefetch-Options: off`.
- **Zero-PII analytics & logging** (`server.ts`, `src/lib/analytics.ts`): Server logs record only service key, delivery status, provider, and timestamp. Client `dataLayer` events exclude names, e-mails, phone numbers, company names, and message text; GTM loads only when a valid `VITE_GTM_ID` is set AND the user explicitly grants consent.
- **Dependency audit**: `bun audit` checked 258 packages and reported 0 vulnerabilities.
- **No unsafe HTML injection**: Static grep confirmed 0 uses of `dangerouslySetInnerHTML`, `innerHTML`, `window.alert`, or placeholder `href="#"`.

---

## PoC Verification

All checks were executed against the actual built codebase and a temporary ephemeral instance of `server.ts` on `127.0.0.1:3999` (terminated cleanly after tests):

1. **TypeScript & Vite Build**:
   - `tsc --noEmit`: PASS (0 errors).
   - `vite build`: PASS (output in `dist/`, including 6 WebP images totaling `898K`, `sitemap.xml`, `robots.txt`, `_headers`, `favicon.svg`).
2. **HTTP Security Headers**:
   - `GET /` returned `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`, and no `X-Powered-By` header.
3. **Unknown API Route**:
   - `GET /api/unknown` → `HTTP 404` JSON.
4. **Contact Form API Validation & Protection**:
   - `POST /api/contact` with `{}` → `HTTP 400` (`MISSING_FIELDS`).
   - Invalid email → `HTTP 400` (`INVALID_EMAIL`).
   - `consent: false` → `HTTP 400` (`MISSING_CONSENT`).
   - Honeypot `website_url` populated → `HTTP 200` (`{ "success": true, "accepted": false, "message": "Demande traitée." }`).
   - Valid payload with human-readable service `"Plans de circulation et organisation des flux"` and no provider credentials → `HTTP 503` (`DELIVERY_NOT_CONFIGURED`); server log printed `{ service: 'plans', status: 'not_configured', provider: 'none' }` with zero PII.
   - Repeated requests past 8 / 15 min window → `HTTP 429` (`RATE_LIMITED`).
5. **Not Testable in This Environment**:
   - Live email delivery via Resend or CRM webhook (no credentials provided).
   - Production Cloudflare Workers deployment & live form endpoint (deployment withheld pending explicit owner approval).
   - Interactive headless browser screenshot/Lighthouse/screen-reader audit.
