# Design System — Mallorca as Local V2

## Brand Identity

Mediterranean editorial luxury. Premium mobile-first experience.
Black/gold/cream palette evolving toward sophisticated travel editorial.

## Color Tokens

### Dark Mode (Default)
| Token | Value | Usage |
|---|---|---|
| --color-bg | #050505 | Page background |
| --color-bg-elevated | #111111 | Elevated surfaces |
| --color-bg-card | #1a1a1a | Cards |
| --color-bg-card-hover | #222222 | Card hover |
| --color-surface | #0a0a0a | Section backgrounds |
| --color-gold | #c9a96e | Primary accent |
| --color-gold-light | #d4b97e | Hover accent |
| --color-gold-dark | #a88b4a | Pressed accent |
| --color-gold-muted | rgba(201,169,110,0.15) | Subtle backgrounds |
| --color-text-primary | #ffffff | Primary text |
| --color-text-secondary | #aaaaaa | Secondary text |
| --color-text-muted | #666666 | Muted/disabled |
| --color-text-inverse | #050505 | On gold backgrounds |
| --color-border | rgba(255,255,255,0.08) | Default borders |
| --color-border-gold | rgba(201,169,110,0.3) | Accent borders |

### Light Mode
| Token | Value |
|---|---|
| --color-bg | #f7f6f2 |
| --color-bg-elevated | #ffffff |
| --color-gold | #9a7a3c |
| --color-text-primary | #1a1a1a |

## Typography

| Role | Font | Weights |
|---|---|---|
| Body | DM Sans | 300-700 |
| Display | Playfair Display | 400-900 |

### Scale
- text-xs: 0.75rem (12px)
- text-sm: 0.875rem (14px)
- text-base: 1rem (16px)
- text-lg: 1.125rem (18px)
- text-xl: 1.25rem (20px)
- text-2xl: 1.5rem (24px)
- text-3xl: 1.875rem (30px)
- text-4xl: 2.25rem (36px)
- text-5xl: 3rem (48px)
- text-6xl: 3.75rem (60px)

## Spacing

| Token | Value |
|---|---|
| --gutter | 16px |
| --gutter-lg | 24px |
| --section-gap | 64px |
| --nav-height | 64px |
| --bottom-nav-height | 72px |

## Border Radii

| Token | Value | Usage |
|---|---|---|
| --radius-sm | 8px | Small elements |
| --radius-md | 12px | Cards, inputs |
| --radius-lg | 16px | Modals, large cards |
| --radius-xl | 24px | Hero sections |
| --radius-full | 9999px | Pills, avatars |

## Component Patterns

### Cards
- Background: var(--color-bg-card)
- Border: 1px solid var(--color-border)
- Border radius: var(--radius-xl)
- Hover: border-color transitions to var(--color-border-gold)

### Buttons
- Primary: bg-gold, text-inverse, rounded-full, px-8 py-4
- Secondary: border-gold, text-gold, rounded-full
- WhatsApp: bg-[#25D366], text-white, rounded-full

### Badges
- Category: bg-gold-muted, text-gold, text-xs, rounded-full
- Status: "On Request" — bg-gold/10, text-gold

## Interaction Standards
- All interactive elements: transition-all duration-200/300
- Easing: cubic-bezier(0.4, 0, 0.2, 1)
- Focus: 2px solid gold, 2px offset
- Touch targets: minimum 44x44px
- Reduced motion: respect prefers-reduced-motion
