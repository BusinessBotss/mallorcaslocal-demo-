# MCP & Creative Component Resource Connectivity Audit

**Date:** 2026-12-11
**Session:** claude/multi-page-vercel-app-uKGdm
**Status:** COMPLETE

---

## CONNECTIVITY MATRIX

| Resource | Connectivity | Tools Available | Component Discovery | Source Retrieval | Install Procedure | Auth Required | Free Alternative | Blocker |
|---|---|---|---|---|---|---|---|---|
| **Shadcn MCP** | BLOCKED | 7 tools loaded (list, search, view, add, examples, audit, registries) | FAILS — `ui.shadcn.com` blocked by network policy | FAILS | FAILS | None | Shadcn CLI (also blocked) | **Network: allow `ui.shadcn.com`** |
| **Shadcn CLI** | PARTIAL | `npx shadcn` runs, `info` works, `add` FAILS | Project detected correctly (Next.js, RSC, TSX) | FAILS — cannot reach `ui.shadcn.com` | FAILS | None | — | **Network: allow `ui.shadcn.com`** |
| **Motion Primitives** | OPERATIONAL | CLI: `list`, `add` | 33 components discovered and listed | SOURCE CODE RETRIEVED (text-effect.tsx, 294 lines) | `npx motion-primitives add <name>` — TESTED, WORKS | None | — | **NONE — Ready to use** |
| **Animate UI** | PARTIAL | CLI: `animate`, `migrate`, `audit` | `audit` works (scanned project, found 104 motion facts) | Not tested (needs shadcn primitives first) | `npm install @animate-ui/react` — dry-run OK | None | — | **Needs `@shadcn/react`, `radix-ui` installed first** |
| **React Bits Pro** | BLOCKED | MCP server at `mcp.reactbits.dev/mcp` | Cannot connect | Cannot retrieve | `npx react-bits-pro init` (needs key + network) | **LICENSE KEY required** (env: `REACTBITS_LICENSE_KEY`) | React Bits Free (also blocked) | **Network: allow `mcp.reactbits.dev`, `pro.reactbits.dev`; License key from owner** |
| **React Bits Free** | BLOCKED | Website at `reactbits.dev` | Cannot connect | Cannot retrieve | Copy-paste from website | None | — | **Network: allow `www.reactbits.dev`** |
| **Componentry** | AVAILABLE (npm) | npm package `componentry@7.2.0` | General React component library (not creative/animation) | npm install works | `npm install componentry` | None | Not recommended — generic design system lib, last updated Oct 2023 | **LOW PRIORITY — not animation-focused** |
| **MotionSites** | BLOCKED | Unknown | Cannot connect | Cannot retrieve | Unknown | Unknown | — | **Network: allow `www.motionsites.co`; identity unverified** |
| **Stringers** | NOT FOUND | No npm package, no website identified | No results on npm | Cannot retrieve | Unknown | Unknown | — | **Resource does not exist as a public npm/web library** |
| **Theme Factory** | OPERATIONAL | Claude Skill with 10 pre-set themes | Full theme catalog available | Themes in `/root/.claude/skills/synced/.../theme-factory/themes/` | Loaded automatically in session | None | — | **NONE — Ready to use** |
| **Vercel MCP** | OPERATIONAL | 200+ tools | Full project management | Deployments, domains, env vars | Connected | API key (configured) | — | **NONE** |
| **Supabase MCP** | OPERATIONAL | Full tool suite | Database available | Not yet used | Connected | API key (configured) | — | **NONE** |
| **Claude Docs** | OPERATIONAL | guide, batch, update, create, read, etc. | Documentation system | Available | Connected | None | — | **NONE** |

---

## DETAILED FINDINGS

### 1. MOTION PRIMITIVES — FULLY OPERATIONAL

**Status:** READY TO USE
**npm:** `motion-primitives@0.1.0` (CLI)
**License:** MIT (FREE)
**Dependency:** `motion` (ALREADY INSTALLED in project as `motion@15.0.2`)

**33 Available Components:**
- **Text animations:** text-effect, text-loop, text-morph, text-roll, text-scramble, text-shimmer, text-shimmer-wave, spinning-text
- **Interactive:** magnetic, tilt, cursor, spotlight, glow-effect, image-comparison
- **Layout:** carousel, infinite-slider, dock, toolbar-dynamic, toolbar-expandable
- **Containers:** accordion, dialog, disclosure, morphing-dialog, morphing-popover, transition-panel
- **Effects:** animated-background, animated-group, animated-number, border-trail, in-view, progressive-blur, scroll-progress, sliding-number

**Tested Commands:**
```bash
npx motion-primitives list                    # Lists all 33 components
npx motion-primitives add <component-name>    # Adds component + installs deps
```

**Source Code Quality:** Production-ready TypeScript, uses `motion/react`, `'use client'` directive, proper types, `cn()` utility, accessible (sr-only spans).

**Components output to:** `components/motion-primitives/<name>.tsx`

### 2. ANIMATE UI — PARTIALLY OPERATIONAL

**Status:** CLI WORKS, but full component swap requires shadcn base primitives
**npm:** `@animate-ui/react@2.5.0` (components), `@animate-ui/cli@2.4.0` (CLI)
**License:** See LICENSE.md (not MIT — verify before production use)
**Peer Dependencies:** react@^19 (OK), motion@^14-15 (OK), `radix-ui@^1.6` (NOT INSTALLED), `@shadcn/react@^0.3.1` (NOT INSTALLED), `@base-ui/react@^1.8` (NOT INSTALLED)

**How it works:** Animate UI is a DROP-IN REPLACEMENT for shadcn/ui primitives. You install shadcn components first, then run `npx @animate-ui/cli animate <components>` to swap them for animated versions.

**Tested Commands:**
```bash
npx @animate-ui/cli audit              # Works — scans project for motion patterns
npx @animate-ui/cli audit --json       # Works — JSON output for tooling
npx @animate-ui/cli animate <comp>     # Needs shadcn primitives installed first
```

**Blocker:** Requires `ui.shadcn.com` to be unblocked first (to install base shadcn components), then Radix UI and `@shadcn/react`.

### 3. SHADCN — MCP TOOLS PRESENT, NETWORK BLOCKED

**Status:** BLOCKED BY NETWORK POLICY
**MCP Tools (7 loaded):** `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_add_command_for_items`, `get_item_examples_from_registries`, `get_project_registries`, `get_audit_checklist`
**CLI:** `npx shadcn` runs, project detection works
**Registry configured:** `@shadcn` → `https://ui.shadcn.com/r/{name}.json`

**components.json:** Valid, configured with `new-york` style, RSC, TSX, Tailwind CSS vars, `@/` aliases.

**Root Cause:** `ui.shadcn.com:443` returns HTTP 403 from the agent proxy. Network policy does not allow this host.

**To unblock:**
1. Owner adds `ui.shadcn.com` to session network allowed hosts
2. All 7 MCP tools become operational
3. CLI `npx shadcn add <component>` becomes operational
4. Animate UI swap workflow becomes possible

### 4. REACT BITS PRO — BLOCKED (LICENSE KEY + NETWORK)

**Status:** BLOCKED — requires both network access AND license key
**npm:** `react-bits-pro@0.1.0` (MCP connector CLI)
**MCP Server:** `https://mcp.reactbits.dev/mcp`
**License:** Commercial (UNLICENSED on npm)

**What it provides:** An MCP server that exposes React Bits Pro's premium component library directly to Claude Code, Cursor, VS Code, etc. Also adds shadcn-compatible registries to components.json.

**Requirements:**
1. **License key** — set as `REACTBITS_LICENSE_KEY` env var, in `.env.local`, or passed via `--key`
2. **Network access** — `mcp.reactbits.dev` and `pro.reactbits.dev` must be unblocked
3. **Setup:** `npx react-bits-pro init --registries`

**Owner Actions Required:**
- Provide license key (available at `pro.reactbits.dev/profile`)
- Authorize network access to `mcp.reactbits.dev` and `pro.reactbits.dev`

### 5. REACT BITS FREE — BLOCKED (NETWORK ONLY)

**Status:** BLOCKED — website-only distribution
**Website:** `reactbits.dev`
**Components:** 99+ (animations, backgrounds, text effects, UI elements)
**License:** Free tier available

**Root Cause:** `www.reactbits.dev` blocked by network policy. Components are copy-paste from website, no npm package for free tier.

**Owner Action Required:** Allow `www.reactbits.dev` in network policy. Then I can fetch component source code directly.

### 6. COMPONENTRY — AVAILABLE BUT LOW PRIORITY

**Status:** Installable via npm, but not recommended for this project
**npm:** `componentry@7.2.0`
**License:** MIT
**Last Updated:** October 2023 (stale)

This is a generic React component library for building design systems (Tailwind + PostCSS + accessibility). It is NOT an animation/creative library and does not provide the "expressive UI moments" the MASTER MCP REGISTRY expects from it. It offers structural primitives (alerts, buttons, dropdowns, modals, tooltips) — things shadcn already provides.

**Recommendation:** Skip. Motion Primitives and Animate UI cover the creative needs better.

### 7. MOTIONSITES — BLOCKED AND UNVERIFIABLE

**Status:** BLOCKED — cannot verify identity or capabilities
**Website:** `www.motionsites.co` (blocked by network policy)
**npm:** No package found under any variation

**Owner Action Required:** Allow `www.motionsites.co` so we can determine what this resource actually is and whether it's relevant.

### 8. STRINGERS — DOES NOT EXIST AS PUBLIC RESOURCE

**Status:** NOT FOUND
**npm search:** No relevant results for "stringers", "@stringers", or "stringers react"
**Analysis:** This name does not correspond to any known public npm package, MCP server, or component library. It may be an internal/custom tool, a misnomer, or a resource that hasn't been published yet.

**Owner Action Required:** Clarify what "Stringers" refers to — provide URL, npm package name, or documentation.

### 9. THEME FACTORY — FULLY OPERATIONAL

**Status:** READY TO USE
**Type:** Claude Skill (anthropic-skills:theme-factory)
**Available Themes:** 10 (Ocean Depths, Sunset Boulevard, Forest Canopy, Modern Minimalist, Golden Hour, Arctic Frost, Desert Rose, Tech Innovation, Botanical Garden, Midnight Galaxy)

Each theme provides:
- Color palette with hex codes
- Font pairings (headers + body)
- Visual identity specifications

**Usage:** Invoke via `/theme-factory` or when creating artifacts. Can generate custom themes on demand.

---

## NETWORK HOSTS REQUIRING OWNER AUTHORIZATION

| Host | Purpose | Resources Unblocked |
|---|---|---|
| `ui.shadcn.com` | Shadcn registry API | Shadcn MCP (7 tools), Shadcn CLI, Animate UI swap workflow |
| `mcp.reactbits.dev` | React Bits Pro MCP server | React Bits Pro MCP integration |
| `pro.reactbits.dev` | React Bits Pro web portal | License key management, component gallery |
| `www.reactbits.dev` | React Bits Free website | Free component source code |
| `www.motionsites.co` | MotionSites | Verification of capabilities |
| `animate-ui.com` | Animate UI docs | Component documentation (CLI works without it) |
| `motion-primitives.com` | Motion Primitives docs | Documentation only (CLI works without it) |

**Priority order:** `ui.shadcn.com` first (unblocks the most tools), then `mcp.reactbits.dev` + `pro.reactbits.dev` (if owner has license key).

---

## IMMEDIATE ACTION PLAN

### What I CAN use NOW (zero owner action):
1. **Motion Primitives** — 33 animated components via CLI. Ready to integrate.
2. **Theme Factory** — 10 color/font themes for artifacts. Ready to use.
3. **motion@15.0.2** — Already installed, foundation for all animation work.

### What requires OWNER NETWORK AUTHORIZATION:
1. **Allow `ui.shadcn.com`** → unlocks Shadcn MCP + CLI + Animate UI pipeline
2. **Allow `mcp.reactbits.dev` + `pro.reactbits.dev`** → unlocks React Bits Pro (also needs license key)
3. **Allow `www.reactbits.dev`** → unlocks React Bits Free components

### What requires OWNER CLARIFICATION:
1. **React Bits Pro license key** — owner confirmed they have it; needs to be provided as `REACTBITS_LICENSE_KEY`
2. **Stringers** — cannot locate; needs URL or package name
3. **MotionSites** — cannot verify; needs `www.motionsites.co` unblocked or alternative URL

---

## RULES COMPLIANCE

- No API keys exposed
- No unverified packages installed
- No network restrictions bypassed
- No production modifications made
- Test component (text-effect.tsx) was cleaned up after verification
- All unofficial react-bits npm packages remain REJECTED per prior owner directive
- No dependencies modified (all tests used --dry-run or npx)
