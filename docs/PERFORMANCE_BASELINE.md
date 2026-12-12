# Performance Baseline — Mallorca as Local V2

Recorded: 2026-12-09
Branch: `claude/multi-page-vercel-app-uKGdm`
Build: Next.js 15.5.29, React 19, Tailwind CSS 4.1

## Bundle Sizes

| Route | Page Size | First Load JS | Type |
|---|---|---|---|
| /[lang] (homepage) | 172 B | 106 kB | SSG |
| /[lang]/explore | 172 B | 106 kB | SSG |
| /[lang]/nightlife | 172 B | 106 kB | SSG |
| /[lang]/experiences | 172 B | 106 kB | SSG |
| /[lang]/venues/[slug] | 172 B | 106 kB | SSG |
| /[lang]/my-plan | 11.3 kB | 117 kB | SSG (client component) |
| /[lang]/this-week | 164 B | 106 kB | SSG |
| /[lang]/gallery | 164 B | 106 kB | SSG |
| /[lang]/legal/* | 137 B | 103 kB | SSG |

### Shared JS
- chunks/255: 46.6 kB
- chunks/4bd1b696: 54.2 kB
- Other shared: 1.93 kB
- **Total shared: 103 kB**

### Middleware: 34.1 kB

## Build Metrics
- Compilation: ~7.4s
- Static pages generated: 178
- Build output: optimized production

## Targets (before React Bits Pro integration)
- First Load JS: < 130 kB (currently 103-117 kB — PASS)
- LCP: < 2.5s target
- CLS: < 0.1 target
- INP: < 200ms target

## Image Transfer (current)
- No external images loaded yet (gradient placeholders)
- Cloudinary CDN configured but no assets uploaded
- When images arrive: target < 200KB per hero image, < 50KB per card thumbnail

## Notes
- These are pre-image, pre-animation baselines
- React Bits Pro integration must be measured against these numbers
- Any component adding > 15 kB to First Load JS needs justification
- All animations must respect prefers-reduced-motion
