# Component Registry — Mallorca as Local V2

Last audited: 2026-12-11

## Evaluation Status

| Component/Library | Source | License | Status | Purpose | Dependencies | Mobile | A11y | Perf Impact | Notes |
|---|---|---|---|---|---|---|---|---|---|
| Next.js 15.5 | npm | MIT | Installed | Framework | react, react-dom | OK | OK | Baseline | App Router + Turbopack |
| React 19.1 | npm | MIT | Installed | UI library | — | OK | OK | Baseline | — |
| Tailwind CSS 4.1 | npm | MIT | Installed | Styling | postcss | OK | OK | Minimal | PostCSS plugin |
| motion 15.0.2 | npm | MIT | Installed | Animation engine | framer-motion | OK | OK | ~40KB | Foundation for Motion Primitives + Animate UI |
| DM Sans | Google Fonts | OFL | Active | Body typography | — | OK | OK | ~20KB | Variable font |
| Playfair Display | Google Fonts | OFL | Active | Display typography | — | OK | OK | ~25KB | Variable font |
| **Motion Primitives** | npm CLI | MIT | **OPERATIONAL** | 33 animated components | motion (installed) | OK | OK | Per-component | `npx motion-primitives add <name>` — TESTED, WORKS |
| **Animate UI** | npm | See LICENSE | **PARTIAL** | Animated shadcn replacements | motion (installed), radix-ui, @shadcn/react (NOT installed) | Unknown | Unknown | Unknown | CLI `audit` works; `animate` needs shadcn base |
| **Shadcn** | npm CLI + MCP | MIT | **BLOCKED** | UI primitives | radix-ui | OK | OK | Per-component | `ui.shadcn.com` blocked by network |
| React Bits Pro | reactbits.dev | Commercial | **BLOCKED** | Premium UI effects | Unknown | Unknown | Unknown | Unknown | Network blocked + license key required |
| React Bits Free | reactbits.dev | Free | **BLOCKED** | Copy-paste components | Unknown | Unknown | Unknown | Unknown | Network blocked (`www.reactbits.dev`) |
| Componentry | npm | MIT | **NOT RECOMMENDED** | Generic design system | postcss, tailwind | OK | OK | Unknown | Last updated Oct 2023; not animation-focused |
| MotionSites | Unknown | Unknown | **UNVERIFIABLE** | Unknown | Unknown | Unknown | Unknown | Unknown | Website blocked; no npm package |
| Stringers | — | — | **NOT FOUND** | Unknown | — | — | — | — | No public npm package or website exists |
| Theme Factory | Claude Skill | — | **OPERATIONAL** | Artifact theming | — | — | — | None | 10 pre-set themes + custom generation |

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

## Preview Route Components (Phase C/D)

| Component | Path | Purpose | Client | Dependencies |
|---|---|---|---|---|
| PreviewPage | src/app/[lang]/preview/page.tsx | Full product experience (4 screens) | Client | — |
| PreviewLayout | src/app/[lang]/preview/layout.tsx | Isolated layout (hides parent nav) | Server | — |
| preview-data | src/lib/preview-data.ts | 13 verified venues, helpers | — | — |

## Rejected

| Component | Source | Reason |
|---|---|---|
| reactbits-installer (npm) | npm/addynoven | Unofficial third-party installer — not from React Bits Pro team. Security risk. |
| react-bits (npm) | npm/dougmiller | Different project (cross-platform React interfaces). Not related to React Bits Pro. |
| @appletosolutions/reactbits | npm | Third-party animation wrapper. Not official React Bits Pro. |
| reactbits-mcp-server (npm) | npm/duocreativelabs | Unofficial third-party MCP server. Not from React Bits Pro team. |

## Integration Workflow

```
RESEARCH → ART DIRECTION → COMPONENT DISCOVERY → TECHNICAL EVALUATION → BRAND ADAPTATION → IMPLEMENTATION → QA
```

Every component must be adapted to the Mallorca as Local design system before use.
No component should be installed solely because it is available.
