# Design Specification
## SkyPulse — Weather Application

---

**Document Version:** 1.0  
**Date:** June 29, 2026  

---

## 1. Design Philosophy

- **Dark Glassmorphism Theme** — Semi-transparent cards with backdrop blur on gradient backgrounds
- **Vibrant Color Palette** — Rich gradients transitioning from deep indigo to purple
- **Micro-animations** — Smooth transitions, hover effects, floating icons, and loading states
- **Premium Typography** — Inter font family from Google Fonts
- **Mobile-First Responsive** — Designed to look great on all screen sizes

---

## 2. Color Palette

| Element | Color | Hex / Value |
|---------|-------|-------------|
| Background Gradient Start | Deep Indigo | `#0f0c29` |
| Background Gradient Mid | Dark Purple | `#302b63` |
| Background Gradient End | Dark Teal | `#24243e` |
| Primary Accent | Vibrant Cyan | `#00d4ff` |
| Secondary Accent | Violet | `#7c3aed` |
| Warm Accent | Orange | `#ff6b35` |
| Card Background | Semi-transparent | `rgba(255, 255, 255, 0.06)` |
| Card Border | Glass border | `rgba(255, 255, 255, 0.1)` |
| Card Hover | Glass hover | `rgba(255, 255, 255, 0.12)` |
| Text Primary | White | `#ffffff` |
| Text Secondary | Light Gray | `rgba(255, 255, 255, 0.65)` |
| Text Muted | Dim Gray | `rgba(255, 255, 255, 0.4)` |
| Error | Soft Red | `#ff4757` |
| Success | Green | `#2ed573` |

---

## 3. Typography

| Element | Font | Weight | Size |
|---------|------|--------|------|
| Logo | Inter | 800 (Extra Bold) | 2rem |
| Page Heading (h1) | Inter | 700 (Bold) | 2rem |
| Section Title (h2) | Inter | 700 (Bold) | 1.5rem |
| Temperature | Inter | 800 (Extra Bold) | 4.5rem |
| Body Text | Inter | 400 (Regular) | 1rem |
| Labels | Inter | 500 (Medium) | 0.75rem |
| Small Text | Inter | 400 (Regular) | 0.875rem |

---

## 4. Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 0.25rem (4px) | Inline gaps, badge padding |
| `--space-sm` | 0.5rem (8px) | Small gaps between elements |
| `--space-md` | 1rem (16px) | Standard padding and margins |
| `--space-lg` | 1.5rem (24px) | Card internal padding |
| `--space-xl` | 2rem (32px) | Section spacing |
| `--space-2xl` | 3rem (48px) | Major section gaps |
| `--space-3xl` | 4rem (64px) | Welcome/empty state padding |

---

## 5. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 8px | Badges, small elements |
| `--radius-md` | 12px | Buttons, inputs |
| `--radius-lg` | 16px | Stat cards, forecast cards |
| `--radius-xl` | 24px | Main weather card |
| `--radius-full` | 9999px | Search input, pill buttons |

---

## 6. Shadows & Effects

| Effect | Value | Usage |
|--------|-------|-------|
| Shadow Small | `0 2px 8px rgba(0,0,0,0.2)` | Subtle depth |
| Shadow Medium | `0 4px 16px rgba(0,0,0,0.3)` | Card depth |
| Shadow Large | `0 8px 32px rgba(0,0,0,0.4)` | Main card depth |
| Glow | `0 0 30px rgba(0,212,255,0.15)` | Accent glow on cards |
| Backdrop Blur | `blur(20px)` – `blur(30px)` | Glassmorphism effect |

---

## 7. Animations

| Animation | Duration | Easing | Trigger |
|-----------|----------|--------|---------|
| `fadeInUp` | 0.5s | ease-out | Section appear |
| `fadeInDown` | 0.6s | ease-out | Header load |
| `fadeIn` | 0.8s | ease-out | Welcome state |
| `float` | 20s | ease-in-out | Background orbs |
| `float-icon` | 3s | ease-in-out | Weather icon bobbing |
| `spin-slow` | 20s | linear | Logo rotation |
| `pulse-gentle` | 3s | ease-in-out | Welcome icon pulse |
| `spin` | 1–2s | linear | Loading rings |
| `shake` | 0.4s | ease-out | Error state |
| Hover lift | 0.3s | ease | Card hover (`translateY(-3px)`) |
| Staggered cards | 0.05s delay each | ease-out | Forecast cards appear |

---

## 8. Layout Components

### 8.1 Header
- Centered layout with SVG logo icon + gradient text title
- Subtitle tagline below

### 8.2 Search Bar
- Horizontal flex: input container + search button
- Input has leading search icon, pill shape, glass background
- Button has gradient background with arrow icon

### 8.3 Current Weather Card
- Glass card with `border-radius: 24px`
- Top: City name + country badge
- Center: Large weather icon + temperature display
- Bottom: 4-column stats grid (Feels Like, Humidity, Wind, Pressure)

### 8.4 Forecast Section
- Title with accent bar
- 5-column grid of forecast cards
- Each card: Day name, date, icon, temp range, description

### 8.5 States
- **Welcome** — Icon + title + subtitle (before first search)
- **Loading** — Triple spinning rings + text
- **Error** — Warning icon + error message + hint text
- **Success** — Weather card + forecast grid

---

## 9. Responsive Breakpoints

| Breakpoint | Target | Key Changes |
|-----------|--------|-------------|
| `> 1024px` | Desktop | Full 5-column forecast, 4-column stats |
| `768px – 1023px` | Tablet | 3-column forecast, 2-column stats |
| `481px – 767px` | Small Tablet | 2-column forecast, 2-column stats |
| `≤ 480px` | Mobile | Stacked search, 2-column forecast & stats |
| `≤ 360px` | Small Mobile | Compact padding, 2-column layout |

---

*End of Design Document*
