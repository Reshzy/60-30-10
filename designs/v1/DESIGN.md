# DESIGN.md — v1 Print-Tech Paper

## 01 Overview

Creative North Star: **"The Financial Survey Sheet."** A calm budget app that reads like a printed technical report on sage paper — hairline rules, mono marginalia, grotesk headlines, one intentional orange accent.

Mode: Persuade on `/`, Operate on app routes (`/dashboard`, `/income`, `/expenses`, `/history`, `/settings`).

## 02 Colors

| Token | Role |
|-------|------|
| Sage Paper | Page background |
| Forest Ink | Primary type, hairlines |
| Muted Ink | Secondary copy, labels |
| Orange Accent | Primary buttons, active nav, progress only |

Never flood surfaces with orange. No purple, glass, or soft cream+terracotta defaults.

## 03 Typography

| Role | Face |
|------|------|
| Display | Space Grotesk — monumental, tight tracking |
| Body | Manrope |
| Meta | Geist Mono — tiny, often uppercase |

Extreme hierarchy: large headlines vs micro annotations. Little mid-size mud.

## 04 Elevation

Flat by default. Hairline borders instead of shadows. Near-sharp corners (`~2px`). Cards appear only as interactive report panels.

## 05 Components

- Masthead: sticky, opaque paper, bottom hairline — no frosted blur.
- Nav active: solid orange fill.
- Progress: orange bar on hairline track.
- Marginalia: FIG labels, rulers, record IDs, timestamps.
- Hero: reserved right-side contour placeholder (CSS), swap-ready.

## 06 Do's and Don'ts

**Do:** asymmetric editorial grids, generous negative space, thin dividers, tabular nums for money.

**Don't:** rounded-everything, soft multi-layer shadows, colorful feature-card grids, stock photography, purple gradients.
