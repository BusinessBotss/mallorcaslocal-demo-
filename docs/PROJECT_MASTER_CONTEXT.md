# Project Master Context — Mallorca as Local

Last updated: 2026-12-12
Branch: claude/multi-page-vercel-app-uKGdm
Latest commit: e70ad74

## 1. Project Identity

| Field | Value |
|---|---|
| Name | Mallorca as Local |
| Production domain | mallorcaslocal.com / www.mallorcaslocal.com |
| Production Vercel project | mallorcaslocal (prj_IdvCdwz3STMdMalbz6S6yYZXwcqo) |
| Demo Vercel project | mallorcas-local (prj_dosMLggb4nIQuErtvL23MaNY3s7Y) |
| Demo Vercel team | team_THNiCbxMiW9XecCTdiX1QPGH |
| Repository | github.com/BusinessBotss/mallorcaslocal-demo- |
| Development branch | claude/multi-page-vercel-app-uKGdm |
| Open PR | #1 — DO NOT merge, close, or modify |
| Preview URL | mallorcas-local-git-claude-multi-976348-business-bots-projects.vercel.app |

**Production is protected.** Never modify the production Vercel project, production domains, or production deployment. All work happens on the demo project and development branch.

## 2. Business Model

Mallorca as Local is a Mediterranean lifestyle companion for visitors to Mallorca. It is NOT a conventional travel directory or booking marketplace.

**Commercial funnel:**
DISCOVER activities → SELECT activities → MY PLAN (trip) → WHATSAPP REQUEST

**Revenue sources:**
- Individual activity requests (WhatsApp)
- Group experience packages (Stag, Hen, Birthday, Friends)
- Multi-activity holiday plans
- Future: AI-assisted concierge, verified commercial partnerships, exclusive benefits

**Current conversion channel:** WhatsApp Business (+34 644 075 065)
All commercial activities are "On request" — no public prices, no checkout, no payment processing.

## 3. Product Vision

**North star:** Discover more. Plan less. Experience Mallorca like a local.

The product serves:
- Pre-arrival planners
- Visitors already in Mallorca
- Returning visitors
- Group organizers (stag, hen, birthday)
- Couples and friends
- People seeking local recommendations

**Three-interaction value rule:** Every major journey must provide meaningful value within three interactions.

## 4. Owner Design Preferences

- Black/soft-black backgrounds (#0a0a0a)
- Raleway display typography with strong weight contrast (200 thin vs 800 bold)
- DM Sans body text
- Off-white foreground (#f5f5f7)
- Restrained gold accent (#c9a96e) — labels, active states only
- Generous negative space between sections
- Real Cloudinary photography, varied across venues
- Zero emojis in the UI
- Symmetrical alignment, consistent margins (20px gutter)
- Lightweight, purposeful animation
- No excessive glass effects, decorative scroll indicators, or oversized heroes

## 5. Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.5+ (App Router) |
| Runtime | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with PostCSS |
| Animation | Motion (framer-motion) 15.0.2, Motion Primitives |
| Images | Cloudinary (cloud: dxhef6dju) |
| State | localStorage (trip, expenses, dates) |
| Conversion | WhatsApp deep links |
| Hosting | Vercel |
| CI | GitHub Actions |
| Testing | Playwright (e2e), TypeScript checks |
| i18n | URL-based routing /[lang]/... |

## 6. Internationalization

Seven languages with URL-based routing:
- English (en) — default
- Spanish (es)
- German (de)
- French (fr)
- Italian (it)
- Arabic (ar) — RTL support
- Russian (ru)

## 7. Current Architecture

### Preview Route (/[lang]/preview)
Four-tab navigation: Today, Explore, My Trip, Groups

**Implemented screens:**
- **Today** — Hero with animated heading, discovery intents grid, featured carousel, tonight editorial, group CTA
- **Explore** — Category filter chips (text-only), venue card grid, venue detail sheet
- **My Trip** — Saved activities list, remove items, consolidated WhatsApp request, Web Share
- **Groups** — Group activities grid, how-it-works steps, WhatsApp group CTA

**Reusable components:**
- ExperienceCard (featured, grid, compact variants)
- EditorialFeature
- VenueSheet (spring-animated overlay)
- SectionHeader
- BottomNav (4-tab with SVG icons, gold active state, trip count badge)

**Motion Primitives integrated (8 of 9 installed):**
- TextEffect — fade-in-blur animated headings
- TextShimmer — gold shimmer on brand text
- AnimatedGroup — blur-slide stagger on card grids
- InView — viewport-triggered section reveals
- Carousel — drag + indicator reel for Featured
- TransitionPanel — blur cross-fade tab transitions
- Magnetic — hover attraction on WhatsApp buttons (desktop only)
- ScrollProgress — gold bar at top (decorative, marked for removal)
- MorphingDialog — installed but not yet active

**Data layer (`src/lib/preview-data.ts`):**
- 13 verified venues (Massimo Pizza excluded per owner decision)
- 5 categories: All, Beach & Sea, Food & Drinks, Nightlife, Experiences
- 4 discovery intents with photographic cards
- Helper functions: img(), getVenuesByCategory(), getFeatured(), getGroupFriendly(), getVenue()

**localStorage keys:**
- `mal-preview-trip` — saved activity slugs (string[])

### Existing Application Routes
The main application has routes for /, /[lang]/venues/[slug], /[lang]/nightlife, /[lang]/this-week, etc. These are production routes that should not be disrupted. The preview route is isolated with its own layout.

## 8. Cloudinary Media

| Field | Value |
|---|---|
| Cloud name | dxhef6dju |
| Base URL | https://res.cloudinary.com/dxhef6dju/image/upload |
| Verified assets | 16 unique public IDs across 13 venues |
| Network status | res.cloudinary.com blocked in dev environment; images load on deployed Vercel |
| Historical cloud | dqje367sj — no active references in source code |

**Unique Cloudinary assets in use (cloud: dxhef6dju):**
1. `v1774107976/5_d0638s.png` — Jet Ski Tour
2. `v1774107977/4_ykfzz0.png` — Social Club
3. `v1774107978/9_l7ileb.png` — (venues.ts only, not in preview-data)
4. `v1774107980/10_gojczo.png` — Shisha Lounge
5. `v1774107981/6_iivrjt.png` — Sunsets Heatwave Boat / group hero
6. `v1774300388/23_fhkqnz.png` — partners hero / group card
7. `v1774300395/8_gf0yft.png` — Boat Rental
8. `v1774300396/28_dwfybr.png` — TodayScreen hero / venues.ts
9. `v1774300400/13_ztcm3p.png` — Tabana
10. `v1774300401/15_rvbkq8.png` — Beach Club Folies
11. `v1774302220/Screenshot_2026-03-23_at_22.43.25_i6psxa.png` — Barbuda Beach
12. `v1774302375/Screenshot_2026-03-23_at_22.45.56_bhplz9.png` — BCM Nightlife
13. `v1774365725/IMG_5725_hssktr.jpg` — MCP Club Pass
14. `v1774372174/IMG_5686_i8hxqh.jpg` — Red Lion
15. `v1774372179/1-scaled.jpg_ag1v3h.webp` — Panama Jack
16. `v1774372793/e1_wytmwc.webp` — Gringos Bingos

**Media verification**: Cannot verify rendering from this environment (network blocked). Images verified as loadable on deployed Vercel. Owner should visually verify all 16 assets on the deployed preview.

**Historical cloud dqje367sj**: No references exist in current source code. Any assets on this cloud are not in use. Full reconciliation requires owner-provided asset list or Cloudinary console access.

The owner expects to supply approximately 500 additional photographs. The media architecture (preview-data.ts, venues.ts, media.ts) supports growth without frontend rewrites — new venues/images only need data entries.

## 9. Venue Inventory

All 13 currently verified venues:
1. Jet Ski Tour (experiences, featured, group-friendly)
2. Boat Rental (experiences, featured, group-friendly)
3. Barbuda Beach (beach-clubs, featured, group-friendly)
4. Beach Club Folies (beach-clubs, group-friendly)
5. BCM Nightlife (nightlife, featured, group-friendly)
6. Social Club (nightlife, group-friendly)
7. Panama Jack (food-drinks, editorial)
8. Red Lion (food-drinks, editorial)
9. Gringos Bingos (nightlife, group-friendly)
10. Sunsets Heatwave Boat (experiences, featured, group-friendly)
11. Tabana (nightlife, group-friendly)
12. Shisha Lounge (food-drinks)
13. MCP Club Pass (nightlife, group-friendly)

**Excluded:** Massimo Pizza (pending explicit owner confirmation).
**Rule:** A venue being present in an old photograph or prototype is not proof of a commercial agreement.

## 10. MCP and Creative Resources

| Resource | Status | Notes |
|---|---|---|
| Motion Primitives CLI | Operational | 9 components installed, 8 integrated |
| Theme Factory | Operational | Claude skill, 10 themes available |
| Shadcn MCP | Blocked | ui.shadcn.com network blocked |
| React Bits Free | Blocked | reactbits.dev network blocked |
| React Bits Pro | Blocked | Network blocked + license key required (REACTBITS_LICENSE_KEY) |
| Componentry | Blocked | componentry.dev network blocked |
| Stringers | Blocked | stringers.io network blocked (design specs, not npm) |
| MotionSites | Blocked | Supabase MCP endpoint, network unverified |
| Animate UI | Blocked | animate-ui.com network blocked |

### Network-Blocked Hosts (require owner authorization in environment settings)
- ui.shadcn.com
- reactbits.dev / www.reactbits.dev / pro.reactbits.dev / mcp.reactbits.dev
- componentry.dev
- animate-ui.com
- motion-primitives.com
- stringers.io

These are owner-configurable network allowlist restrictions in the Claude Code cloud environment, not infrastructure limitations.

## 11. Security and Governance Constraints

Non-negotiable rules (preserve verbatim):
- Never expose API keys or credentials.
- Never modify production.
- Never merge or close PR #1.
- Do not introduce paid services without owner approval.
- Do not publish unverified commercial agreements or prices.
- Do not fabricate venues, events, reviews, or availability.
- Do not create unnecessary custom animation systems while premium component evaluation remains pending.
- Do not treat a WhatsApp click as a confirmed booking.
- Do not introduce unnecessary tracking or personal data collection.
- Do not silently reintroduce Massimo's Pizza without explicit owner authorization.
- Do not introduce unrelated establishments as confirmed partners.
- Payment activation, new paid services, production changes, and new personal data processing require explicit authorization.

## 12. What is NOT Yet Implemented

| Feature | Status | Priority |
|---|---|---|
| Expense splitting | Implemented | In TripScreen, integer arithmetic |
| Stag & Hen dedicated flow | Implemented | GroupsScreen with planner |
| Build Your Weekend planner | Implemented | GroupsScreen interactive planner |
| Hidden Gems editorial | Implemented | 4 gems in preview-data.ts |
| Travel dates in My Trip | Implemented | TripScreen date picker |
| Day-by-day trip organization | Not started | Medium |
| Mallorca Weekly | Partial | /this-week route exists, content sparse |
| Communities (WhatsApp groups) | Not started | Low |
| Cross-device sharing | Not started | Requires backend |
| SEO landing pages | Not started | Medium — acquisition |
| AI concierge | Not started | Requires backend authorization |
| Payment processing | Not started | Requires PAYMENT_SYSTEM_PRODUCTION_GATE |
| Full media reconciliation | Partial | 16 assets inventoried, historical cloud empty |
| Supplier onboarding template | Implemented | src/lib/supplier-onboarding.ts |
| Activity types for groups | Implemented | 15 types including boat-party, jet-ski, birthday |

## 13. Performance Baseline

| Metric | Value | Date |
|---|---|---|
| Preview route JS | 26.9 kB first load | 2026-12-12 |
| Partners route JS | 7.6 kB first load | 2026-12-12 |
| Shared first-load JS | 103 kB | 2026-12-12 |
| Static pages generated | 185+ | 2026-12-12 |
| TypeScript errors | 0 | 2026-12-12 |
| Build status | Passing | 2026-12-12 |
| Playwright specs | 9 passed, 36 failed (pre-existing) | 2026-12-12 |

**Measured Core Web Vitals (Playwright, localhost, NOT estimates):**

| Route | Viewport | FCP | LCP | CLS | DOM Loaded | Full Load | Transfer |
|---|---|---|---|---|---|---|---|
| Preview | Mobile 390px | 528ms | 528ms | 0.0000 | 658ms | 858ms | 15KB |
| Partners | Mobile 390px | 380ms | 380ms | 0.0000 | 381ms | 773ms | 42KB |
| Preview | Desktop 1440px | 644ms | 644ms | 0.0000 | 788ms | 1325ms | 15KB |
| Partners | Desktop 1440px | 376ms | 376ms | 0.0000 | 355ms | 682ms | 42KB |

All routes achieve LCP well under 2.5s and zero CLS. These are localhost measurements; deployed performance depends on CDN and Cloudinary response times.

**Accessibility audit results (Playwright, 2026-12-12):**
- HTML lang attribute: set correctly per locale
- Skip-to-content: present on preview and partners pages
- Heading hierarchy: correct
- Images missing alt: 0
- Keyboard tab order: functional
- Focus-visible: gold outline (2px solid var(--color-gold))
- Reduced-motion CSS: present (scroll-behavior: auto, animation-duration: 0.01ms)
- Unlabeled buttons: fixed (aria-labels added across all screens)

**Test suite note:** 36 test failures are pre-existing — the test suite references old routes (/en/explore, /en/gallery) and old DOM structure (article elements, venue count of 14) from before the current route architecture. These are NOT regressions from the consolidation commit.

## 14. Continuation Instructions

To continue development:

1. Clone the repository and check out branch `claude/multi-page-vercel-app-uKGdm`.
2. Run `npm install` to install dependencies.
3. Run `npx tsc --noEmit` to verify zero type errors.
4. Run `npm run build` to verify production build.
5. The preview route is at `src/app/[lang]/preview/page.tsx`.
6. Motion Primitives are at `src/components/motion-primitives/`.
7. Data layer is at `src/lib/preview-data.ts` and `src/lib/constants.ts`.
8. Design tokens are at `src/styles/globals.css`.
9. Deploy to the demo Vercel project (prj_dosMLggb4nIQuErtvL23MaNY3s7Y, team_THNiCbxMiW9XecCTdiX1QPGH).
10. Never deploy to or modify the production project (prj_IdvCdwz3STMdMalbz6S6yYZXwcqo).

### Key decisions already made
- Massimo Pizza excluded from preview
- WhatsApp is the sole conversion channel (no checkout)
- All commercial activities are "On request"
- Dark-first design with Raleway/DM Sans
- Motion Primitives as the primary animation library
- Preview route isolated from main application
- PR #1 stays open

### Decisions requiring owner authorization
- Adding blocked hosts to network allowlist
- React Bits Pro license key
- Publishing any public prices
- Activating payment processing
- Introducing backend services (Supabase, etc.)
- Production deployment
- Reintroduction of Massimo Pizza
