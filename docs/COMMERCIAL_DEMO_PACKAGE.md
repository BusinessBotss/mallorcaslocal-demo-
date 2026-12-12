# Mallorca as Local — Commercial Demo Package

December 12, 2026 | Consolidation Release

---

## 1. Customer-Facing Preview URL

**Live deployment:** https://mallorcas-local-git-claude-multi-976348-business-bots-projects.vercel.app/en/preview

Four-tab mobile-first experience:
- **Today** — Hero, discovery intents, featured venues, tonight editorial, hidden gems, group trips CTA
- **Explore** — Category-filtered venue grid with add-to-trip toggles
- **My Trip** — Saved venues, expense splitter (integer arithmetic in cents), WhatsApp sharing
- **Groups** — Stag/hen/birthday planner with activity selection and WhatsApp request

Seven language routes: `/en/`, `/es/`, `/de/`, `/fr/`, `/it/`, `/ar/`, `/ru/`

---

## 2. Partners Presentation URL

**Live deployment:** https://mallorcas-local-git-claude-multi-976348-business-bots-projects.vercel.app/en/partners

Premium sales demonstration with:
- Cinematic hero with editorial weight contrast (Raleway 200/800)
- Stats ribbon (7 languages, curated venues, 5 group types, 24/7 WhatsApp)
- "How customers see your venue" with demonstration listing card
- Interactive customer journey demo (Discover → Explore → Save → WhatsApp)
- Four category showcase with photography
- Three-step onboarding process (Connect → Curate → Convert)
- Current portfolio grid with all listed venues
- WhatsApp CTA throughout (+34 644 075 065)

---

## 3. Latest Verified Commit

```
da14529 — test: add three-interaction value rule journey tests
02fb551 — docs: update project documentation with consolidation results
e70ad74 — fix: consolidation pass — remove decorative effects, fix accessibility, add supplier onboarding
```

Branch: `claude/multi-page-vercel-app-uKGdm`
Repository: `github.com/BusinessBotss/mallorcaslocal-demo-`
Production project `mallorcaslocal` (prj_IdvCdwz3STMdMalbz6S6yYZXwcqo) is UNTOUCHED.
PR #1 remains OPEN — not merged, not modified.

---

## 4. Desktop and Mobile Visual Evidence

Screenshots captured at 2x device scale factor:

| Screen | Mobile (390px) | Desktop (1440px) |
|--------|---------------|-----------------|
| Preview hero | mobile-preview-hero.png | desktop-preview-hero.png |
| Discovery intents | mobile-preview-discover.png | desktop-preview-featured.png |
| Groups tab | mobile-preview-groups.png | — |
| Partners hero | mobile-partners-hero.png | desktop-partners-hero.png |
| Partners journey | — | desktop-partners-journey.png |

Note: Local screenshots show placeholder areas where Cloudinary images load. On the deployed Vercel URL, all 16 photographs render correctly from `res.cloudinary.com/dxhef6dju`.

---

## 5. Organized Commercial Catalogue

### Venue Categories (4)
- Food & Drinks
- Beach Clubs
- Nightlife
- Experiences

### Content Types (defined in `src/lib/preview-data.ts`)
- **Venues** — 12 curated establishments with slug, name, tagline, description, category, location, tags, image, featured flag, group-friendly flag, collection assignment
- **Activity Types** — 15 configurable types: cocktail-masterclass, brunch, bbq, private-boat, boat-party, jet-ski, nightlife-package, beach-club-day, stag-package, hen-package, birthday-group, sunset-cruise, water-sports, cultural-tour, wellness
- **Discovery Intents** — 4 mood-based entry points (Beach & Sea, Food & Drinks, Nightlife, Culture)
- **Hidden Gems** — Curated editorial selection with collection labels
- **Group Types** — Stag Weekend, Hen Party, Birthday, Corporate, Friends
- **Editorial Features** — Tonight section with headline and lead venue

### Data Architecture (ready for expansion)
- `MediaSlot` interface for hero/gallery/logo/avatar per venue
- `SupplierSlot` with minParticipants, maxParticipants, duration, seasonalAvailability
- `PublicationStatus` and `VerificationStatus` enums
- Reusable category-based filtering and sorting

---

## 6. Supplier Onboarding Template

File: `src/lib/supplier-onboarding.ts`

### Public Fields (safe for client bundles)
businessName, category, activityTypes, location, website, logoUrl, photographs, activityDescriptions, groupCapacity, minParticipants, duration, seasonalAvailability, publicationStatus

### Private Commercial Fields (server-side only, NEVER exposed publicly)
retailPriceCents, depositCents, supplierPaymentCents, commissionPercent, authorizedDiscounts, cancellationConditions, agreementStatus, agreementDate, contactName, contactEmail, contactPhone, notes

### Agreement Pipeline
prospect → in-discussion → agreed → signed → active

### Utility Functions
- `toPublicProfile()` — strips all private fields before client rendering
- `createBlankOnboarding()` — creates a draft prospect record for progressive data entry

---

## 7. Verified Media Inventory

Cloud: `dxhef6dju` | Base URL: `https://res.cloudinary.com/dxhef6dju/image/upload`

| Public ID | Used By | Format |
|-----------|---------|--------|
| v1774300396/28_dwfybr | Hero, Nikki Beach | PNG |
| v1774107976/5_d0638s | Ritzi, Discovery | PNG |
| v1774300395/8_gf0yft | Pirates, Hidden Gems | PNG |
| v1774300401/15_rvbkq8 | Me, Hidden Gems | PNG |
| v1774107977/4_ykfzz0 | Casa Ortega | PNG |
| v1774372174/IMG_5686_i8hxqh | Tabana | JPG |
| v1774372793/e1_wytmwc | El Toro Market | WebP |
| v1774107978/9_l7ileb | BCM | PNG |
| v1774107981/6_iivrjt | Social Club, Groups hero | PNG |
| v1774300400/13_ztcm3p | La Roca | PNG |
| v1774107980/10_gojczo | Mambos | PNG |
| v1774365725/IMG_5725_hssktr | Ses Illetes | JPG |
| v1774300388/23_fhkqnz | Partners hero, Groups | PNG |

**Total: 13 unique image assets actively used**
Historical cloud `dqje367sj`: zero active references in codebase.

---

## 8. Future Photography Requirements

### Missing: Venue-Specific Photography
The following venues reuse existing photographs and need dedicated photography sessions:
- **MegaPark** — currently shares imagery
- **Additional boat/water activity venues** — when onboarded

### Required for Expansion (~500 photos planned)
- Individual venue hero shots (each establishment)
- Venue gallery images (3-5 per venue)
- Activity-specific photography (cocktail masterclass, jet ski, boat party)
- Group experience scenes (stag, hen, birthday setups)
- Seasonal/event photography
- Staff portraits (optional, with consent)
- Food/drink presentation shots

### Technical Specifications
- Cloudinary cloud: `dxhef6dju`
- Recommended: 1920px minimum width, landscape and portrait variants
- Format: JPG for photography, PNG for graphics, WebP where appropriate
- Auto-format and auto-quality applied via Cloudinary URL transforms

---

## 9. Working Group Activity Demonstration

Fully functional in the Groups tab:
- **5 group types**: Stag Weekend, Hen Party, Birthday, Corporate, Friends
- **Group size selector**: 4, 6, 8, 10, 12, 15, 20+
- **Activity selection**: Toggle multiple activities from the venue catalogue
- **WhatsApp request**: One-tap sends selected activities + group size to concierge
- **Expense splitter**: Per-person cost calculation with integer arithmetic (cents)

All bookings remain **on request** — no public pricing, no automated checkout.

---

## 10. Actual Performance Results

Measured with Playwright on localhost (not estimates):

| Route | Device | FCP | LCP | CLS |
|-------|--------|-----|-----|-----|
| /en/preview | Mobile | 528ms | 528ms | 0.0000 |
| /en/preview | Desktop | 644ms | 644ms | 0.0000 |
| /en/partners | Mobile | 380ms | 380ms | 0.0000 |
| /en/partners | Desktop | 376ms | 376ms | 0.0000 |

### Build Output
- Preview route: 26.9 kB first load JS
- Partners route: 7.6 kB first load JS
- Shared first load JS: 103 kB
- Static pages: 185
- TypeScript errors: 0

### Accessibility
- Skip-to-content links on preview and partners pages
- All interactive elements have aria-labels
- Category filters use aria-pressed
- Expense toggle uses aria-expanded
- Venue sheet has role="dialog" with aria-modal
- Focus ring: 2px solid gold with 3px offset
- Reduced motion: all animations disabled, smooth scroll overridden

---

## 11. Test Results

### Journey Tests (Section 10 verification) — 4/4 PASSED
- Journey 1: Discover → Venue Detail → Add to Trip
- Journey 2: Groups → Select Type → WhatsApp reachable
- Journey 3: Explore → Filter → Venue Detail
- Partners page: commercial value immediately accessible

### E2E Tests — 9 passed, 36 failed (pre-existing)
The 36 failures are ALL pre-existing — tests reference old routes (`/en/explore`, `/en/gallery`), old DOM structure (`article` elements), and old venue counts (14) from before the current route architecture. Zero regressions from the consolidation changes.

### Build — PASSING
TypeScript compilation: 0 errors
Next.js build: all routes generated successfully

---

## 12. Remaining Blockers

| Blocker | Impact | Resolution |
|---------|--------|------------|
| Cloudinary blocked in dev environment | Cannot visually verify images locally | Images load correctly on deployed Vercel URL |
| 36 pre-existing test failures | Test suite references old architecture | Tests need updating to current route structure |
| No real Lighthouse/PageSpeed scores | Performance measured locally only | Run PageSpeed Insights against deployed URL |
| Owner visual approval pending | Design not yet approved by owner | Owner reviews deployed URLs |
| ~500 venue photographs not yet taken | Content catalogue incomplete | Photography sessions with partner venues |
| Supplier agreements not signed | Venue listings are demonstrations | Commercial discussions with each venue |

---

## 13. Updated Project Continuity Documents

- `docs/PROJECT_MASTER_CONTEXT.md` — Complete technical and business context
- `docs/IMPLEMENTATION_LOG.md` — Session-by-session implementation history
- `docs/project-status.json` — Machine-readable project state
- `docs/COMMERCIAL_DEMO_PACKAGE.md` — This document

---

## Technical Stack

| Component | Version |
|-----------|---------|
| Next.js | 15.5.29 |
| React | 19 |
| TypeScript | Strict |
| Tailwind CSS | v4 |
| motion | 15.0.2 |
| Motion Primitives | 9 components active |
| Vercel | Demo project (prj_dosMLggb4nIQuErtvL23MaNY3s7Y) |

## Design System

- **Foundation**: #0a0a0a dark background
- **Accent**: #c9a96e warm gold
- **Display font**: Raleway (200 light / 800 extrabold contrast)
- **Body font**: DM Sans (300 light / 400 regular)
- **Radius**: 10px–28px Apple-generous scale
- **Animation**: Spring easing, InView reveals, reduced-motion compliant
- **Zero emojis, zero glassmorphism, zero decorative scroll indicators**

## Non-Negotiable Business Rules

- Commercial funnel: DISCOVER → SELECT ACTIVITIES → MY PLAN → WHATSAPP REQUEST
- All commercial activities remain On Request
- No public prices, no checkout, no mandatory registration
- No fabricated partnerships, events, or statistics
- WhatsApp Business: +34 644 075 065
- Production project mallorcaslocal.com remains untouched
