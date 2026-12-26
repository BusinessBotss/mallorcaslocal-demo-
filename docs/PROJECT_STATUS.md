# CEDE owner review

The isolated branch is `codex/cede`. Start at `/en/cede` or substitute es, de, fr, it, ar or ru. The public homepage exits this review. A fresh tab opened directly at the legacy preview keeps its original experience.

Phase 2 remains at `aef779873cf75f8c86d9bc2ea2014f4071689ef4`. Phase 3 remains at `1232637e6aaf794c0842e6f227e37d47600628dc`. The integration reuses their engine, photos, translations, booking actions and protected inventory. The Phase 4 production build generated 206 pages. All 203 localized page checks returned HTTP 200 and 50 unit tests passed. The historical source fingerprints match. This does not verify a database.

Discover opens CEDE. Explore includes This Week, Gallery and Community. My Trip opens My Plan and its itinerary and expenses link. In this review the itinerary uses eligible My Plan selections, leaving the separate legacy trip store intact. Dates and expense features use their original stores. Groups opens the existing planner directly. The legacy itinerary and Groups content remains in English. The original Corporate photo needs owner restoration at its existing Cloudinary URL. Its fallback remains active on failure.

Review the nonproduction deployment for this branch in the protected Vercel project `mallorcas-local`. Never promote this branch as part of owner review. To withdraw the review, stop sharing its URL and use the previous checkpoint. To undo this integration on the branch, revert the integration commit and any later review-only fixes in reverse order, then verify the baseline tests. Avoid rewriting history.

# Project Status — Mallorca as Local V2

Last updated: 2026-12-09
Branch: `claude/multi-page-vercel-app-uKGdm`

## Phase 2: Foundation Validation & Premium Experience

### Completed (Phase 1)
- [x] Repository verified and checkpoint saved
- [x] Next.js 15 + React 19 + TypeScript + Tailwind v4 scaffold
- [x] 8 routes with 150 static pages
- [x] i18n (7 languages, English default, RTL Arabic)
- [x] Design system (black/gold/cream palette, DM Sans + Playfair Display)
- [x] 14 venues migrated from original index.html
- [x] Mobile bottom navigation (5 tabs)
- [x] PWA manifest
- [x] All prices removed — "On Request" only
- [x] WhatsApp integration as primary channel

### In Progress (Phase 2)
- [x] Vercel project identity investigation
- [x] i18n middleware fixed (English default, no browser override)
- [ ] My Plan selection system (localStorage, global context)
- [ ] WhatsApp message composer
- [ ] Media architecture (Cloudinary abstraction)
- [ ] Legal pages (terms, privacy, cookies, booking)
- [ ] PWA service worker
- [ ] Mallorca Weekly structure
- [ ] Communities structure
- [ ] Visual quality audit
- [ ] Performance baseline
- [ ] Preview deployment

### Not Started
- [ ] React Bits Pro integration (BLOCKED — awaiting docs)
- [ ] Shadcn MCP evaluation
- [ ] Componentry evaluation
- [ ] Animate UI evaluation
- [ ] MotionSites evaluation
- [ ] Supabase database
- [ ] Advanced image gallery (~500 images)
- [ ] AI concierge (future phase)
- [ ] Payment system (future phase, NOT AUTHORIZED)

## Vercel Projects

| Project | ID | Custom Domain | Role |
|---|---|---|---|
| mallorcaslocal | prj_IdvCd... | mallorcaslocal.com | PRODUCTION — DO NOT MODIFY |
| mallorcas-local | prj_dosML... | none | Historical project |
| mallorca-app | prj_ZzSc2... | none | Historical project |

## Blockers

| Blocker | Severity | Action Required |
|---|---|---|
| React Bits Pro site blocked | P2 | User to provide integration docs or approve network access |
| Component MCPs not connected | P3 | User to provide MCP configurations progressively |
| No Cloudinary images yet | P3 | ~500 images coming, architecture ready |
| Legal pages need review | P2 | Professional legal review before launch |
