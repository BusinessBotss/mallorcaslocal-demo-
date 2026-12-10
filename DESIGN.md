# DESIGN.md — Mallorca as Local

## Creative Concept: Mediterranean in Motion

A contemporary, editorial, cinematic lifestyle application that communicates freedom, summer, discovery, friendship and local knowledge. Not a travel directory. Not a SaaS dashboard. A visual companion for your Mallorca holiday.

---

## Typography

| Role | Family | Weights | Usage |
|---|---|---|---|
| Display | Raleway | 200, 300, 400, 500, 600, 700, 800, 900 | Headlines, navigation, labels, buttons |
| Body | Montserrat | 400, 500, 600, 700 | Descriptions, forms, content |

### Type Scale
- Hero headline: 42px / weight 200+900 / tracking -0.04em / line-height 1.05
- Section headline: 28-32px / weight 200+900 / tracking -0.03em / line-height 1.1
- Card title: 22-24px / weight 800 / tracking -0.02em
- Body: 14px / weight 400
- Label: 10px / weight 700 / tracking 0.14em / uppercase
- Caption: 11-12px / weight 400-600

### Typography Effects
- **Kinetic Text Reveal**: Split-word animation with staggered delays via IntersectionObserver
- **Rotating Text**: CSS keyframe animation cycling discovery verbs (discover/explore/experience/celebrate)
- **Blur-In Text**: 12px blur dissolve with upward translation
- **Scroll Reveal**: Fade + translateY(32px) on intersection

---

## Color Tokens

```css
--bg: #050505           /* Deep black */
--bg-elevated: #0e0e0e  /* Modal, elevated surfaces */
--bg-card: #141414      /* Card backgrounds */
--bg-surface: #1a1a1a   /* Active surfaces */
--fg: #f0ebe3           /* Primary text (warm off-white) */
--fg-secondary: #8a8a8f /* Secondary text */
--fg-muted: #454547     /* Muted, disabled text */
--accent: #c9a96e       /* Warm gold — primary accent */
--accent-warm: #d4a053  /* Warmer gold variant */
--accent-dim: rgba(201,169,110,0.10)  /* Gold tint for backgrounds */
--accent-glow: rgba(201,169,110,0.25) /* Gold glow for emphasis */
--border: rgba(255,255,255,0.06)       /* Subtle borders */
--border-active: rgba(201,169,110,0.35) /* Active/premium borders */
--danger: #ff453a       /* Error, remove actions */
--success: #30d158      /* Positive balances, confirmations */
```

Gold accent usage: sparingly. Labels, badges, active navigation indicators, premium card borders, CTAs. Never as background fills for large surfaces.

---

## Spacing

| Token | Value | Usage |
|---|---|---|
| Section padding | 48px vertical | Between editorial spreads |
| Card gap | 10-12px | Between grid items |
| Inner padding | 16-20px | Cards, modals |
| Body gutter | 16px min | Side margins (safe-area aware) |
| Section header margin | 16-20px bottom | Before content |

---

## Grid System

- **App shell**: max-width 480px, centered
- **Photo grid**: 2-column CSS grid, 10-12px gap
- **Masonry grid**: 2-column with span-2 feature items (every 5th) and varied aspect ratios
- **Horizontal scroll**: flex, scroll-snap-type: x mandatory
- **Editorial spread**: full-width within app shell, generous vertical spacing

---

## Image Treatments

### Aspect Ratios
- Reel gallery: 3:4 (portrait, 85vw width)
- Photo cards: 3:4, 1:1, 3:2 (masonry variation)
- Editorial hero: full-width, 280-380px fixed height
- Thumbnails: 52x52px with 10px border-radius
- Group activity cards: 140x180px

### Gradient Overlays
All photo cards use `linear-gradient(to top)` for text legibility:
- Standard: rgba(0,0,0,0.88) → rgba(0,0,0,0.3) → transparent
- Editorial: rgba(0,0,0,0.92) → rgba(0,0,0,0.5) → rgba(0,0,0,0.15)
- Hero: var(--bg) → rgba(5,5,5,0.4) → rgba(5,5,5,0.2) → rgba(5,5,5,0.5)

### Cloudinary
- Cloud: `dxhef6dju`
- Base: `https://res.cloudinary.com/dxhef6dju/image/upload`
- Transformations: `w_{width},h_{height},c_fill,q_auto,f_auto`

---

## Motion Design System

### Duration Tokens
```css
--dur-micro: 150ms    /* Button feedback, toggles */
--dur-nav: 220ms      /* Navigation transitions, chip selection */
--dur-card: 350ms     /* Card transitions, image reveals */
--dur-reveal: 600ms   /* Scroll reveals, text animations */
--dur-hero: 900ms     /* Hero entrance, blur-in text */
--stagger: 60ms       /* Stagger between sibling animations */
```

### Easing Curves
```css
--ease: cubic-bezier(0.25, 0.46, 0.45, 0.94)        /* Standard ease */
--ease-out: cubic-bezier(0.16, 1, 0.3, 1)            /* Decelerate (reveals) */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)     /* Overshoot (playful) */
```

### Animation Types
| Type | Duration | Easing | Trigger |
|---|---|---|---|
| Kinetic text reveal | var(--dur-reveal) | ease-out | Page load / screen entry |
| Rotating text | 10s loop | ease | Continuous |
| Scroll reveal (fade+slide) | var(--dur-reveal) | ease / ease-out | IntersectionObserver (threshold 0.15) |
| Blur-in text | var(--dur-hero) | ease-out | IntersectionObserver |
| Image scale reveal | var(--dur-card) + 1.2s | ease / ease-out | IntersectionObserver |
| Hero parallax | Continuous | Passive scroll | Scroll event |
| Button press | var(--dur-micro) | ease | :active (scale 0.96) |
| Bottom sheet | 0.5s | ease-out | Modal open |
| Toast | 0.3s | linear | Programmatic |

### Reduced Motion
All animations respect `prefers-reduced-motion: reduce` — durations set to 0.01ms, transforms and filters removed.

---

## Navigation

### Bottom Navigation (5 items)
1. **Today** — Sun icon — Homepage with hero, featured, editorial sections
2. **Explore** — Search icon — Venue grid with category filters
3. **My Trip** — Map pin icon — Itinerary builder with sharing
4. **Groups** — People icon — Stag & Hen, group booking
5. **Friends** — Currency icon — Expense splitting

### Supplementary Access
- **Concierge**: Floating action button (FAB) on all screens except Concierge, plus header button on Today
- **Venue detail**: Bottom sheet modal from any venue card

### Navigation Behavior
- 64px height with safe-area bottom padding
- Frosted glass background: rgba(5,5,5,0.92) + backdrop-filter blur(28px)
- Active state: gold accent color
- Badge indicator: 4px gold dot for My Trip when items present
- Scroll-to-top on tab switch

---

## Accessibility

- Semantic headings (h1-h4) on every screen
- All images have descriptive alt text
- Touch targets minimum 44x44px effective area
- Color contrast: off-white (#f0ebe3) on deep black (#050505) = 15.4:1
- Gold accent (#c9a96e) on black (#050505) = 8.2:1
- prefers-reduced-motion fully supported
- Safe-area insets for notched devices
- -webkit-tap-highlight-color: transparent for clean touch feedback
- aria-label on icon-only buttons (FAB concierge)
- RTL support ready (no hardcoded directional margins in layout)

---

## Responsive Breakpoints

| Breakpoint | Treatment |
|---|---|
| < 480px | Mobile-first default, full-width layouts |
| 768px+ | App shell bordered, centered |
| All widths | Side gutters: max(16px, env(safe-area-inset)) |

---

## Component Inventory

### Primitive Components
- **btn** / btn-primary / btn-ghost / btn-sm / btn-block
- **chip** / chip.active (filter pills)
- **card** / card-premium (bordered containers)
- **label** / label-accent (uppercase micro-labels)
- **toast** (notification feedback)
- **modal-overlay** / modal-sheet (bottom sheet)

### Composite Components
- **Reel Gallery**: scroll-snap horizontal, 85vw items, 3:4 portrait
- **Photo Card (pc)**: image with gradient overlay + text
- **Editorial Card (ed-card)**: full-bleed image with overlay content
- **Editorial Feature (ed-feature)**: 320px premium card with CTA
- **Scroll Stack (ss-item)**: sticky-positioned stacking cards
- **Group Type Card (gtype)**: 200px image card with overlay
- **Trip Item**: horizontal list item with thumbnail
- **Day Card**: bordered container for itinerary grouping
- **Expense Row**: flex row with balance indicator
- **Editorial Spread**: section with divider, label, oversized headline

### Gallery Types Implemented
1. **Reel Gallery** — Horizontal scroll-snap, full-height venue photos
2. **Scroll Stack** — Sticky cards that stack on scroll (Editor's Picks)
3. **Masonry Grid** — Alternating aspect ratios in 2-column grid (Explore)
4. **Editorial Pair** — Side-by-side or stacked editorial feature cards (Groups)

---

## Commercial Architecture

### Funnel: DISCOVER → SELECT → MY PLAN → WHATSAPP REQUEST
- All venues display "On Request" badge
- No public prices, no cart totals, no checkout
- WhatsApp: +34 644 075 065
- Booking requests are NOT confirmed bookings (disclaimer on all CTAs)

### Group Business
- Stag & Hen parties: premium editorial treatment
- Group sizes: 6, 8, 16, 20+ guests
- 10 activity categories: Cocktail Masterclass, Brunch, BBQ, Boat Party, Private Boat, Jet Ski, Beach Club, Nightlife, VIP Experience, Entertainment
- Multi-activity planner via My Trip
- WhatsApp group package request

---

## Performance Targets

- No GSAP, Three.js or heavy animation libraries
- CSS transitions and transforms only
- Native IntersectionObserver for scroll animations
- Lazy loading on all below-fold images
- Eager loading on hero image only
- Cloudinary auto-format (f_auto) and auto-quality (q_auto)
- Responsive image sizing via Cloudinary transforms
- No external JavaScript dependencies
- Single HTML file: ~64KB total
- Target: LCP < 2.5s, FID < 100ms, CLS < 0.1
