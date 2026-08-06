---
target: dashboard
total_score: 29
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 0
timestamp: 2026-08-06T01-40-37Z
slug: app-app-dashboard-page-tsx
---
# Dashboard Critique (post clarify/onboard/harden/polish)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Balances/overspend clear; no period/scope on all-time totals |
| 2 | Match System / Real World | 3 | Buckets map to the job; Exhibit/FIG still lab-like for first-timers |
| 3 | User Control and Freedom | 3 | Log expense / Add income on-page; overspend has no recovery path |
| 4 | Consistency and Standards | 3 | Print-tech coherent; active nav lacks aria-current |
| 5 | Error Prevention | 3 | Blank≠zero gates fake zeros; period ambiguity can still mislead spend calls |
| 6 | Recognition Rather Than Recall | 3 | Remaining hero + on-card allocated/spent; window still assumed |
| 7 | Flexibility and Efficiency | 2 | Fast scan→log; no accelerators; motion ignores reduced-motion |
| 8 | Aesthetic and Minimalist Design | 4 | Remaining-led Operate sheet; chrome earns its pixels |
| 9 | Error Recovery | 2 | Empty→Add income excellent; overspend names problem, does not coach next step |
| 10 | Help and Documentation | 3 | Empty teaches activation; filled relies on strip % with little rule scaffolding |
| **Total** | | **29/40** | **Good** |

Delta vs prior run: **23 → 29** (+6). Closed: P0 empty state, P1 CTAs, P1 overspend numeral.

## Design Specificity Verdict

**LLM assessment**: Authored for this product. Survey Sheet language (FIG. 01, Exhibits A–C, RecordStrip, hairline triptych, mono CTAs) encodes Instant Boundaries — not interchangeable SaaS chrome. Empty-state honesty (blank ≠ zero, Held placeholder) is product-specific. Remaining risk is first-timers learning the sheet metaphor before the number; hierarchy correctly elevates remaining once filled.

**Deterministic scan**: `detect.mjs` exited **0** with **0 findings** across eight dashboard-surface files. Detector and LLM agree the visual system is clean; remaining gaps are a11y/motion/scope (reduced-motion, aria-current, period label) outside detector rules.

**Visual overlays**: No user-visible overlay — browser automation unavailable; CLI scan only.

## Overall Impression

The dashboard now behaves like an Operate surface for “can I spend this?” — remaining-first, honest empty, clear next actions, overspend on the hero numeral. Biggest remaining opportunity: name the time window so Instant Boundaries are not all-time by accident, and give overspend a single calm next step without inventing new product features.

## What's Working

1. **Remaining-first Operate craft** — Exhibit cards make spendability the hero.
2. **Honest empty state** — Gates exhibits, teaches blank≠zero, single Add income CTA.
3. **Overspend truthfulness** — Destructive CountUp + label + bar; CTAs close the decision loop.

## Priority Issues

### [P2] Budget scope / period never stated
- **Why**: All-time ledger without a label produces false confidence or false panic.
- **Fix**: FigLabel meta or RecordStrip: “All recorded activity” (or real period if product adds one).
- **Suggested command**: `/impeccable clarify`

### [P2] Overspent state has no recovery guidance
- **Why**: High-stakes moment ends on alarm without agency.
- **Fix**: One line under overspent cards linking existing History (and/or Add income) — no new features.
- **Suggested command**: `/impeccable clarify`

### [P2] Motion ignores prefers-reduced-motion
- **Why**: PRODUCT a11y commitment; GSAP can obscure the remaining numeral. Detector confirmed in source.
- **Fix**: Short-circuit StaggerCards / CountUp / AnimatedProgress to final values under reduced-motion.
- **Suggested command**: `/impeccable animate`

### [P2] Active nav lacks aria-current
- **Why**: Location is visual-only for screen readers.
- **Fix**: `aria-current="page"` on active Link in V1AppNav.
- **Suggested command**: `/impeccable audit`

### [P3] Overspent aria-label phrasing is contradictory
- **Why**: “overspent, −$X remaining” muddles SR status.
- **Fix**: “Needs: overspent by $X”.
- **Suggested command**: `/impeccable clarify`

## Persona Red Flags

**Alex**: Remaining scan is fast; no shortcut to Log expense; GSAP can’t be skipped.

**Sam**: Missing aria-current; motion may animate the critical number; Overspent text mitigates color-only; progress now labeled.

**Casey**: CTAs mid-viewport (not thumb-zone); unlabeled period is deadly between app switches before a purchase.

**Student / young pro**: Empty path clear; filled answers the number but not “this paycheck vs all time.”

## Minor Observations

- Empty RecordStrip teaching structure before numbers — keep.
- Progress clamps at 100% when overspent while numeral goes negative — intentional; keep SR in sync.
- Savings “spent” language may confuse later (out of this surface’s P0).

## Questions to Consider

1. Is all-time the honest default, or a silent product decision disguised as UI?
2. Should overspend feel like a stop sign or a coach?
3. Would naming the window on the FIG meta be enough without changing queries?
4. If the only question is spendability, how much Survey Sheet teaching belongs above the fold?

## Cognitive Load

Low–moderate. Single-focus remaining heroes; lifetime totals without a period label still force invented context. Five-tab nav stays at the working-memory edge.
