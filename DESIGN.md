---
name: 60-30-10
description: Print-tech editorial budgeting UI around the 60/30/10 rule
colors:
  sage-paper: "oklch(0.92 0.018 130)"
  paper-deep: "oklch(0.86 0.022 130)"
  forest-ink: "oklch(0.22 0.035 150)"
  muted-ink: "oklch(0.42 0.03 150)"
  orange-accent: "oklch(0.65 0.19 45)"
  orange-on-accent: "oklch(0.99 0.01 80)"
  hairline: "oklch(0.22 0.035 150 / 0.18)"
  destructive: "oklch(0.55 0.2 25)"
typography:
  display:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Manrope, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.12em"
rounded:
  none: "0px"
  hairline: "2px"
  sm: "2px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.orange-accent}"
    textColor: "{colors.orange-on-accent}"
    rounded: "{rounded.hairline}"
    padding: "8px 12px"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "oklch(0.6 0.19 45)"
    textColor: "{colors.orange-on-accent}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.hairline}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.hairline}"
  nav-active:
    backgroundColor: "{colors.orange-accent}"
    textColor: "{colors.orange-on-accent}"
    rounded: "{rounded.hairline}"
  report-panel:
    backgroundColor: "oklch(0.94 0.014 130 / 0.3)"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.none}"
---

# Design System: 60-30-10

## Overview

**Creative North Star: "The Financial Survey Sheet."**

60-30-10 should feel like a printed financial report on sage paper — calm, precise, and trustworthy. Typography does the heavy lifting: monumental grotesk headlines against tiny mono marginalia. Layouts use editorial grids, hairline rules, and intentional negative space instead of soft SaaS cards.

Persuade surfaces (landing `/v1`) earn attention with one visual anchor and restrained motion. Operate surfaces (dashboard, forms, history) stay quiet so remaining balances and entry fields stay clear on mobile.

**Canonical implementation today:** print-tech tokens and chrome under `[data-design="v1"]` (`/v1`, `components/v1/`, `components/v1/v1.css`). Live `/` still uses an older cream system in `app/globals.css` until the print-tech direction is promoted.

**Key Characteristics:**

- Sage paper field + forest ink + one orange accent
- Extreme type hierarchy (display vs micro mono)
- Flat elevation; hairlines over shadows
- Near-sharp corners (~2px)
- Technical marginalia (FIG labels, rulers, record strips)
- Mobile-first; WCAG-conscious contrast and reduced motion

## Colors

A monochrome-leaning paper palette with a single warm orange accent. Neutrals are tinted toward forest green, not pure gray.

### Primary

- **Ledger Orange** (`oklch(0.65 0.19 45)`): Primary buttons, active navigation, progress bars, and rare highlights only.

### Neutral

- **Sage Paper** (`oklch(0.92 0.018 130)`): Page background.
- **Paper Deep** (`oklch(0.86 0.022 130)`): Hero placeholder / recessed paper.
- **Forest Ink** (`oklch(0.22 0.035 150)`): Primary text, hairlines, scroll markers.
- **Muted Ink** (`oklch(0.42 0.03 150)`): Secondary copy and labels.
- **Hairline** (`oklch(0.22 0.035 150 / 0.18)`): Borders and dividers.

### Named Rules

**The One Accent Rule.** Orange appears on ≤~10% of any screen — CTAs, active nav, progress, critical highlights. Never flood backgrounds or large surfaces with orange.

**The Paper Field Rule.** Surfaces stay in the sage/paper family. Avoid floating pure-white cards on cream.

## Typography

**Display Font:** Space Grotesk (with ui-sans-serif fallback)  
**Body Font:** Manrope (with ui-sans-serif fallback)  
**Label/Mono Font:** Geist Mono (with ui-monospace fallback)

**Character:** Technical editorial — bold, tight display; readable humanist body; archival mono annotations.

### Hierarchy

- **Display** (600, clamp ~2.25–3.75rem, lh 1.05, tracking −0.045em): Landing hero only.
- **Headline** (600, ~1.875–2.25rem, tracking −0.04em): Page titles in operate UI.
- **Title** (600, ~1.25rem): Panel / section titles.
- **Body** (400, 1rem, lh ~1.6, max ~65ch): Supporting copy.
- **Label** (400, 10px / 0.625rem, tracking 0.12em, often uppercase): FIG labels, nav, meta, buttons.

### Named Rules

**The Extreme Scale Rule.** Prefer monumental vs micro. Avoid muddy mid-sizes that collapse hierarchy.

## Layout

- Content column: `max-w-6xl` with horizontal inset so side rulers can frame the sheet on marketing.
- Spacing rhythm: 4pt scale (4 / 8 / 12 / 16 / 24 / 32 / 48 / 64).
- Landing: asymmetric editorial grid — copy left, contour/hero placeholder right; film ruler as section punctuation.
- Operate: single-column forms (`max-w-lg`); dashboard as three hairline exhibits.
- Mobile-first; side scroll rulers appear from `sm` up.

## Elevation & Depth

Flat by default. Depth comes from hairline borders, tonal paper shifts, and section rules — not soft multi-layer shadows.

### Shadow Vocabulary

- **None at rest.** `--shadow-soft` is forced to `none` under `[data-design="v1"]`.

### Named Rules

**The Flat Sheet Rule.** No frosted glass, no floating card lift. Sticky mastheads stay opaque paper with a bottom hairline.

## Shapes

Near-sharp geometry. Default radius `2px` (`0.125rem`). Progress tracks and report panels may be fully square. Avoid large pill radii and rounded-everything UI.

## Components

### Buttons

- **Shape:** ~2px radius; mono / uppercase tracking on marketing CTAs.
- **Primary:** Ledger Orange fill, light text.
- **Ghost / Outline:** Transparent with ink border or muted text; no heavy fill.
- **Focus:** Ring uses orange accent (`--ring`).

### Cards / Containers

- **Report panels:** Hairline border, translucent paper fill, no shadow.
- Use only when interaction needs a boundary (forms, calculator). Prefer rules + whitespace otherwise.

### Inputs / Fields

- Hairline border, paper/background fill, ~2px radius, tabular nums for money.
- Labels often mono uppercase micro type.

### Navigation

- Sticky opaque masthead; mono uppercase links.
- Active: solid orange fill, light text.
- Mobile: horizontal scroll for nav items.

### Signature: Marginalia & Rulers

- FIG labels, record strips, film rulers, side scroll rulers with scroll-linked triangles.
- Contour hero slot is CSS placeholder — swap artwork later without layout change.

### Progress

- Thin hairline track; orange fill (destructive when overspent).

## Do's and Don'ts

### Do:

- **Do** keep orange rare and intentional.
- **Do** use hairline dividers, FIG/meta mono, and tabular numbers for currency.
- **Do** design mobile-first with accessible contrast and keyboard focus.
- **Do** honor `prefers-reduced-motion` (jump scroll markers; keep motion purposeful).
- **Do** preserve functionality, routes, auth, and business logic when restyling.

### Don't:

- **Don't** invent testimonials, stats, reviews, or financial outcome claims.
- **Don't** use purple gradients, glassmorphism, glossy 3D blobs, or stock photography.
- **Don't** rebuild soft cream + heavy shadow “generic SaaS” cards as the target look.
- **Don't** round everything or rely on multi-layer shadows for hierarchy.
- **Don't** flood pages with orange or colorful feature-card grids.
