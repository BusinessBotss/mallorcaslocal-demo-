# MCP Registry — Mallorca as Local

Last audited: 2026-12-11

## Connected & Operational

| MCP | Status | Tools Available | Notes |
|---|---|---|---|
| Vercel | OPERATIONAL | 200+ tools | Full project management, deployments, domains |
| Supabase | OPERATIONAL | Full suite | Database available, not yet used |
| Claude Docs | OPERATIONAL | guide, batch, update, create, read | Documentation system |
| Claude Code Remote | OPERATIONAL | Active | Session management |
| Theme Factory | OPERATIONAL | Claude Skill (10 themes) | Color/font theming for artifacts |

## Connected but Network-Blocked

| MCP | Status | Tools Loaded | Blocker | Action Required |
|---|---|---|---|---|
| Shadcn MCP | 7 TOOLS LOADED, CANNOT REACH REGISTRY | list, search, view, add, examples, audit, registries | `ui.shadcn.com` blocked (HTTP 403) | Owner: allow `ui.shadcn.com` in network policy |

## Requires Network + Authentication

| Resource | Status | Type | Blocker | Action Required |
|---|---|---|---|---|
| React Bits Pro | BLOCKED | MCP server (`mcp.reactbits.dev/mcp`) | Network blocked + license key needed | Owner: allow `mcp.reactbits.dev`, `pro.reactbits.dev`; provide `REACTBITS_LICENSE_KEY` |
| React Bits Free | BLOCKED | Website (copy-paste) | Network blocked | Owner: allow `www.reactbits.dev` |

## Operational via CLI (No MCP needed)

| Resource | Status | CLI Command | Components | Notes |
|---|---|---|---|---|
| Motion Primitives | OPERATIONAL | `npx motion-primitives add <name>` | 33 animated components | FREE, MIT, source code retrieval verified |
| Animate UI | PARTIAL | `npx @animate-ui/cli audit` | Shadcn drop-in replacements | CLI works; `animate` command needs shadcn base components |
| Shadcn CLI | PARTIAL | `npx shadcn add <name>` | Full shadcn catalog | CLI runs but `add` blocked by network (same host) |

## Not Found / Unverifiable

| Resource | Status | Notes |
|---|---|---|
| MotionSites | BLOCKED | `www.motionsites.co` blocked; no npm package; cannot verify |
| Stringers | NOT FOUND | No npm package, no website identified |
| Componentry | AVAILABLE but NOT RECOMMENDED | Generic React design system lib (v7.2.0, Oct 2023); not animation-focused |

## Rules

- Do NOT assume a documented MCP is already connected
- Do NOT install unofficial substitutes for blocked MCPs
- Do NOT auto-connect MCPs without verification
- Verify actual access before using any MCP tool
- Report connection failures with specific error details
- Do NOT expose API keys or credentials
- Do NOT modify production
