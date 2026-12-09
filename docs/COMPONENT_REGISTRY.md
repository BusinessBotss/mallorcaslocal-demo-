# Component Registry — Mallorca as Local V2

Last updated: 2026-12-09

## Evaluation Status

| Component/Library | Source | License | Status | Purpose | Dependencies | Mobile | A11y | Perf Impact | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Next.js 15.5 | npm | MIT | Installed | Framework | react, react-dom | OK | OK | Baseline | App Router + Turbopack |
| React 19.1 | npm | MIT | Installed | UI library | — | OK | OK | Baseline | — |
| Tailwind CSS 4.1 | npm | MIT | Installed | Styling | postcss | OK | OK | Minimal | PostCSS plugin |
| DM Sans | Google Fonts | OFL | Active | Body typography | — | OK | OK | ~20KB | Variable font |
| Playfair Display | Google Fonts | OFL | Active | Display typography | — | OK | OK | ~25KB | Variable font |
| React Bits Pro | reactbits.dev | Commercial | BLOCKED | Premium UI effects | Unknown | Unknown | Unknown | Unknown | Site blocked by network policy. User has API key. Awaiting official integration docs. DO NOT use unofficial npm installers. |
| Shadcn MCP | — | — | NOT EVALUATED | Component primitives | Unknown | Unknown | Unknown | Unknown | Awaiting MCP connection |
| Componentry | — | — | NOT EVALUATED | Expressive moments | Unknown | Unknown | Unknown | Unknown | Awaiting MCP/docs |
| Animate UI | — | — | NOT EVALUATED | Transitions/feedback | Unknown | Unknown | Unknown | Unknown | Awaiting MCP/docs |
| MotionSites | — | — | NOT EVALUATED | Design intelligence | Unknown | Unknown | Unknown | Unknown | Awaiting MCP/docs |

## Installed Components (Custom)

| Component | Path | Purpose | Client/Server | Dependencies |
|---|---|---|---|---|
| Header | src/components/layout/Header.tsx | Navigation + language switcher | Client | — |
| BottomNav | src/components/layout/BottomNav.tsx | Mobile bottom navigation (5 tabs) | Client | — |
| HeroSection | src/components/sections/HeroSection.tsx | Homepage hero | Server | — |
| CategoriesSection | src/components/sections/CategoriesSection.tsx | 6-category grid | Server | — |
| FeaturedSection | src/components/sections/FeaturedSection.tsx | Featured venues carousel/grid | Server | — |
| HowItWorksSection | src/components/sections/HowItWorksSection.tsx | 3-step process | Server | — |
| FooterSection | src/components/sections/FooterSection.tsx | Footer with legal + contact | Server | — |

## Rejected

| Component | Source | Reason |
|---|---|---|
| reactbits-installer (npm) | npm/addynoven | Unofficial third-party installer — not from React Bits Pro team. Security risk. |
| react-bits (npm) | npm/dougmiller | Different project (cross-platform React interfaces). Not related to React Bits Pro. |
| @appletosolutions/reactbits | npm | Third-party animation wrapper. Not official React Bits Pro. |

## Integration Workflow

```
RESEARCH → ART DIRECTION → COMPONENT DISCOVERY → TECHNICAL EVALUATION → BRAND ADAPTATION → IMPLEMENTATION → QA
```

Every component must be adapted to the Mallorca as Local design system before use.
No component should be installed solely because it is available.
