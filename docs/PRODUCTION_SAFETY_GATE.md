# Production Safety Gate — Mallorca as Local

## Current Phase: MVP (WhatsApp-only conversion)

### Active Funnel
DISCOVER → SELECT → MY PLAN → WHATSAPP REQUEST

### What is NOT Active
- No payment processing
- No checkout
- No user accounts or authentication
- No personal data collection beyond WhatsApp contact
- No live availability checking
- No automated booking confirmation

## Security Checklist

| Check | Status | Notes |
|---|---|---|
| No secrets in repo | PASS | Verified at c3d4522 |
| No .env files committed | PASS | .gitignore includes .env* |
| No API keys in source | PASS | — |
| No hardcoded credentials | PASS | — |
| CSP headers | TODO | Configure in next.config.ts |
| HTTPS enforced | PASS | Vercel default |
| XSS prevention | PASS | React default escaping |
| Input sanitization | TODO | WhatsApp message encoding |
| Rate limiting | N/A | No server-side APIs yet |
| CORS | N/A | Static generation, no API routes |

## Privacy Checklist

| Check | Status | Notes |
|---|---|---|
| No unnecessary data collection | PASS | Only localStorage for My Plan |
| No tracking without consent | TODO | No analytics installed yet |
| Cookie consent | TODO | Needed before analytics |
| Privacy policy | TODO | Template prepared, needs legal review |
| GDPR considerations | TODO | Minimal data, but need legal review |
| No PII in URLs | PASS | — |
| No PII in localStorage | PASS | Only venue slugs stored |

## Cost Controls

| Service | Status | Limits |
|---|---|---|
| Vercel | Active | Hobby plan limits apply |
| Cloudinary | Configured | Free tier, monitor usage |
| Supabase | Not created | — |
| AI services | None active | — |

## Deployment Safety

| Rule | Status |
|---|---|
| No production deploys without review | ACTIVE |
| Preview deploys for development | ACTIVE |
| Original index.html preserved | PASS |
| Development on isolated branch | PASS |
| No destructive git operations | ACTIVE |

## Payment System Production Gate (FUTURE)

When explicitly authorized:
- Separate orders, reservations, payments, payment events
- Verified webhooks with signature validation
- Idempotency keys on all payment operations
- Inventory holds with TTL
- Reconciliation system
- Refund and dispute handling
- Secure QR issuance downstream
- Never confirm reservation from frontend redirect alone
- All P0/P1 issues resolved before activation

**Current status: NOT AUTHORIZED — Do not build or activate.**
