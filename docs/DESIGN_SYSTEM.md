# Design System — Mallorca as Local

Mediterranean Dusk: Apple-inspired dark layout with generous spacing, frosted glass surfaces, and spring animations. Mobile-first premium editorial.

## Color Tokens

### Dark Mode (Default)

| Token | Value | Usage |
|---|---|---|
| --color-bg | #0a0a0a | Page background |
| --color-bg-elevated | #141414 | Elevated surfaces |
| --color-bg-card | rgba(255,255,255,0.04) | Glass cards |
| --color-bg-card-hover | rgba(255,255,255,0.07) | Card hover |
| --color-surface | #111111 | Section backgrounds |
| --color-gold | #c9a96e | Primary accent |
| --color-gold-light | #dcc08a | Hover accent |
| --color-gold-dark | #a88b4a | Pressed accent |
| --color-gold-muted | rgba(201,169,110,0.10) | Subtle backgrounds |
| --color-text-primary | #f5f5f7 | Primary text |
| --color-text-secondary | #a1a1a6 | Secondary text |
| --color-text-muted | #6e6e73 | Muted/disabled |
| --color-text-inverse | #0a0a0a | On gold backgrounds |
| --color-border | rgba(255,255,255,0.06) | Default borders |
| --color-border-hover | rgba(255,255,255,0.12) | Hover borders |
| --color-border-gold | rgba(201,169,110,0.20) | Accent borders |

### Status Colors

| Token | Value |
|---|---|
| --color-success | #30d158 |
| --color-warning | #ffd60a |
| --color-error | #ff453a |

### Glass Surfaces

| Token | Value |
|---|---|
| --glass-bg | rgba(255,255,255,0.04) |
| --glass-bg-hover | rgba(255,255,255,0.07) |
| --glass-border | rgba(255,255,255,0.08) |
| --glass-blur | 20px |

### Shadow System

| Token | Value |
|---|---|
| --shadow-sm | 0 1px 2px rgba(0,0,0,0.2) |
| --shadow-md | 0 4px 16px rgba(0,0,0,0.2) |
| --shadow-lg | 0 8px 32px rgba(0,0,0,0.3) |
| --shadow-glow | 0 0 40px rgba(201,169,110,0.08) |
| --shadow-hover | 0 12px 40px rgba(0,0,0,0.35) |

### Light Mode

Applied via `[data-theme="light"]` and `@media (prefers-color-scheme: light)` guarded by `:root:not([data-theme="dark"])`.

| Token | Value |
|---|---|
| --color-bg | #fbfbfd |
| --color-bg-elevated | #ffffff |
| --color-bg-card | rgba(0,0,0,0.03) |
| --color-surface | #f5f5f7 |
| --color-gold | #8a6914 |
| --color-gold-muted | rgba(138,105,20,0.08) |
| --color-text-primary | #1d1d1f |
| --color-text-secondary | #6e6e73 |
| --color-text-muted | #aeaeb2 |
| --color-text-inverse | #ffffff |
| --color-border | rgba(0,0,0,0.06) |
| --color-border-gold | rgba(138,105,20,0.20) |
| --glass-bg | rgba(0,0,0,0.03) |
| --shadow-sm | 0 1px 2px rgba(0,0,0,0.06) |
| --shadow-lg | 0 8px 32px rgba(0,0,0,0.08) |
| --shadow-glow | 0 0 40px rgba(138,105,20,0.06) |

## Typography

| Role | Font | Weights | Tracking |
|---|---|---|---|
| Display | Raleway | 200–900 | -0.025em |
| Body | DM Sans | 300–700 | -0.011em |

### Type Scale

| Token | Value |
|---|---|
| --text-xs | 0.75rem (12px) |
| --text-sm | 0.875rem (14px) |
| --text-base | 1rem (16px) |
| --text-lg | 1.125rem (18px) |
| --text-xl | 1.25rem (20px) |
| --text-2xl | 1.5rem (24px) |
| --text-3xl | 2rem (32px) |
| --text-4xl | 2.5rem (40px) |
| --text-5xl | 3.25rem (52px) |
| --text-6xl | 4rem (64px) |

### Weight Contrast

- Hero headings: Raleway weight 200 (ultra-light editorial)
- Section headings: Raleway weight 700–800 (bold contrast)
- Body: DM Sans weight 400
- Captions/muted: DM Sans weight 300

## Spacing

| Token | Value | Usage |
|---|---|---|
| --gutter | 20px | Side padding |
| --gutter-lg | 32px | Wide padding |
| --section-gap | 80px | Between sections |
| --section-gap-lg | 120px | Major section breaks |
| --nav-height | 64px | Top navigation |
| --bottom-nav-height | 76px | Bottom tab bar |

## Border Radii

| Token | Value | Usage |
|---|---|---|
| --radius-sm | 10px | Small elements, chips |
| --radius-md | 16px | Cards, inputs |
| --radius-lg | 20px | Modals, large cards |
| --radius-xl | 28px | Hero sections, sheets |
| --radius-full | 9999px | Pills, avatars |

## Easing Curves

| Token | Value | Usage |
|---|---|---|
| --ease-spring | cubic-bezier(0.25, 0.46, 0.45, 0.94) | Natural spring |
| --ease-smooth | cubic-bezier(0.4, 0, 0.2, 1) | General transitions |
| --ease-out | cubic-bezier(0.16, 1, 0.3, 1) | Exit animations |

## CSS Keyframes

- `fadeUp` — opacity 0→1, translateY 20px→0
- `fadeIn` — opacity 0→1
- `scaleIn` — opacity 0→1, scale 0.96→1
- `shimmer` — background-position sweep
- `float` — translateY 0→-6px→0

## Component Patterns

### Cards
- Background: var(--color-bg-card) — translucent glass
- Border: 1px solid var(--color-border)
- Border radius: var(--radius-xl)
- Hover: border-color transitions to var(--color-border-gold)
- Backdrop filter: blur(var(--glass-blur)) for glass effect

### Buttons
- Primary: bg-gold, text-inverse, rounded-full, px-8 py-4
- Secondary: border-gold, text-gold, rounded-full
- WhatsApp: bg-[#25D366], text-white, rounded-full

### Badges
- Category: bg-gold-muted, text-gold, text-xs, rounded-full
- Status: "On Request" — bg-gold/10, text-gold

## Interaction Standards

- All interactive elements: transition-all duration-200/300
- Easing: var(--ease-smooth)
- Focus ring: 2px solid gold, 3px offset, radius-sm
- Touch targets: minimum 44x44px
- Reduced motion: `prefers-reduced-motion: reduce` forces 0.01ms durations
- Selection: gold-muted background, gold text
- Scrollbar: 6px wide, transparent track, rgba(255,255,255,0.08) thumb

## Mobile Considerations

- Safe area insets: padding-bottom calc(bottom-nav-height + safe-area-inset-bottom)
- RTL: `[dir="rtl"]` text-align right
- PWA standalone: user-select none on body, auto on interactive elements
- Viewport: 100dvh minimum height
- Overflow-x: hidden on body

## Motion Primitives (Installed)

| Component | Source | Usage |
|---|---|---|
| TextEffect | motion-primitives | Animated headings (blur, fade-in-blur, scale) |
| TextShimmer | motion-primitives | Gold shimmer on brand text (limit to 1 usage) |
| AnimatedGroup | motion-primitives | Stagger entrance on card grids |
| InView | motion-primitives | Viewport-triggered reveals (below-fold only) |
| Carousel | motion-primitives | Horizontal experience reels |
| TransitionPanel | motion-primitives | Blur cross-fade tab transitions |

**Removed by owner directive:** ScrollProgress (decorative), Magnetic (desktop-only, no mobile benefit)
