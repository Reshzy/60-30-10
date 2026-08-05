---
target: dashboard
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 2
timestamp: 2026-08-05T07-47-54Z
slug: app-app-dashboard-page-tsx
---
# Dashboard Critique

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Remainings and overspend visible; zero-income reads as a healthy $0 ledger; no period/scope |
| 2 | Match System / Real World | 3 | Needs/Wants/Savings map to the job; FIG/Exhibit/Live ledger is print metaphor over money language |
| 3 | User Control and Freedom | 2 | Escape only via 5-tab nav; no on-page log spend / add income / undo |
| 4 | Consistency and Standards | 3 | Print-tech tokens held; hover on dead panels; motion ignores reduced-motion |
| 5 | Error Prevention | 2 | Overspend after the fact; empty income still shows three "live" exhibits |
| 6 | Recognition Rather Than Recall | 3 | Buckets on-card; must recall where to log and what time window applies |
| 7 | Flexibility and Efficiency | 1 | No shortcuts, no primary Operate CTA, no deep-link into expense by bucket |
| 8 | Aesthetic and Minimalist Design | 3 | Flat triptych matches north star; header stack delays the decision |
| 9 | Error Recovery | 2 | Overspent label exists; no recovery path; hero numeral stays calm when negative |
| 10 | Help and Documentation | 1 | No empty-state teaching; assumes 60/30/10 Operate literacy |
| **Total** | | **23/40** | **Acceptable — significant improvements needed** |

## Design Specificity Verdict

**LLM assessment**: The exhibit strip (FIG. 01, RecordStrip, A/B/C hairline panels, mono micro-labels, square progress) reads as this product’s print-tech “Financial Survey Sheet,” not generic fintech cards. Hierarchy correctly elevates **remaining** as the decision number. Specificity leaks where the page still says “Dashboard,” stacks theatrical meta (“Record live,” “Buckets 3”), and offers no spendability next step—so the craft is branded while the job-to-be-done surface still feels category-interchangeable.

**Deterministic scan**: `detect.mjs` exited 0 with **0 findings** across all eight dashboard-surface files. No AI-slop or contrast hits. Detector and LLM agree the visual language is clean for print-tech; the UX gaps (empty state, next action, reduced-motion, progressbar name, `aria-current`) are outside what the detector flags.

**Visual overlays**: No reliable user-visible overlay — browser automation unavailable in this harness; CLI scan only.

## Overall Impression

The dashboard *looks* like the Survey Sheet and puts remaining balances where they belong—but it still behaves like a quiet status page, not an Operate surface for “can I spend this?” The biggest opportunity: treat zero-income and overspend as first-class states, and close the loop from remaining → log expense without a five-tab hunt.

## What's Working

1. **Remaining is the typographic hero** on each exhibit; allocated/spent are demoted — correct Instant Boundaries hierarchy.
2. **Print-tech craft holds** — hairline triptych, Exhibit A–C, mono %, square progress, orange only on bar/active nav — Operate-quiet Survey Sheet, not soft SaaS cards.
3. **Overspend flips label + bar to destructive** without flooding the sheet orange — One Accent Rule held.

## Priority Issues

### [P0] Zero-income / empty Operate state missing
- **Why it matters**: Primary users can’t answer “can I spend this?” without income; a $0 “live ledger” erodes calm trust and invites false confidence.
- **Fix**: When `totalIncome === 0`, gate or replace exhibits with one quiet prompt + primary path to Income (e.g. add pay to unlock boundaries).
- **Suggested command**: `/impeccable onboard`

### [P1] Decision surface has no next action
- **Why it matters**: Instant boundaries fail if after “yes/no” the user must hunt Income/Expenses across five masthead tabs on mobile.
- **Fix**: One quiet mono CTA under the strip: “Log expense” / “Add income”; orange only on the true primary.
- **Suggested command**: `/impeccable clarify`

### [P1] Overspend doesn’t emphasize the hero remaining numeral
- **Why it matters**: Distracted mobile users miss the stop signal while scanning the big numbers.
- **Fix**: Apply destructive (or strong ink weight) to the CountUp when `remaining < 0`; keep the bar as secondary confirm.
- **Suggested command**: `/impeccable harden`

### [P2] Motion ignores `prefers-reduced-motion`
- **Why it matters**: DESIGN.md + PRODUCT a11y require it; StaggerCards/CountUp/AnimatedProgress become noise for vestibular/sensitive users. Detector missed this; Assessment B confirmed in source.
- **Fix**: Skip GSAP tweens under reduced-motion; set final width/text immediately. Add `aria-label` on progressbars and `aria-current="page"` on active nav.
- **Suggested command**: `/impeccable animate` (pair with `/impeccable audit`)

### [P2] Header chrome dilutes the spend answer
- **Why it matters**: “Dashboard” + “Record live” / “Buckets 3” delay the decision and leak persuasion marginalia onto an Operate sheet.
- **Fix**: Product-language H1 (“Remaining by bucket” or keep Budget Summary as title); strip only income + meaningful scope; drop filler meta.
- **Suggested command**: `/impeccable distill`

## Persona Red Flags

**Alex (Power User)**: Five equal nav tabs, no keyboard-evident quick add, hover on non-interactive panels — check-then-log never starts on the decision screen.

**Sam (Accessibility)**: Progressbars lack accessible names; CountUp/stagger ignore reduced motion; 10px uppercase mono dominates chrome — high cost for low-vision and keyboard users. Active nav has no `aria-current`.

**Casey (Distracted Mobile)**: Must parse FIG + H1 + strip + spent line before remainings; horizontal scroll of five nav targets; overspend easy to miss on the hero numeral in a store aisle.

**Student / young pro (project)**: Needs a fast Wants remaining read before a purchase; gets editorial theater and no “log this coffee” path — may screenshot numbers then abandon, or treat $0 income as free-to-spend.

## Minor Observations

- Cards use `hover:bg-card/40` but aren’t links — false affordance.
- `AnimatedProgress` defaults include `rounded-full`; callers override to square — fragile token discipline.
- Spent-of-income line is useful but competes with per-bucket remaining as a second focal metric.
- No “as of” / period — RecordStrip could carry scope instead of “Buckets 3.”
- Brand “60-30-10” in nav is strong; page H1 “Dashboard” doesn’t carry the rule.

## Questions to Consider

1. If the only line above the fold were three remainings, what would you delete first — FIG, “Dashboard,” or the RecordStrip?
2. Should overspend feel like a stamped survey correction (destructive ink on the figure) or stay a quiet footnote under a calm number?
3. Is “Live ledger” honest when totals are all-time with no paycheck period — or is that the trust crack?
4. After “Wants remaining $12.40,” what’s the one control that must exist without opening another IA branch?
5. For Operate, how much print marginalia is craft versus persuasion leaking onto a decision sheet?

## Cognitive Load

Moderate. Failures: unclear primary next action; decorative meta competing with remaining; missing empty/zero-income framing; timeframe unlabeled; motion without reduced-motion escape. Sticky nav exposes 5 destinations on every glance.
