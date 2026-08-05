# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Students and young professionals who want a fast, low-friction way to check whether they are staying within their 60/30/10 budget after getting paid or before everyday purchases. Primary context is mobile.

## Product Purpose

60-30-10 is a minimal personal finance app built around the 60/30/10 budgeting rule. Guests can try a live allocation calculator; signed-in users track income and expenses against Needs, Wants, and Savings buckets and see remaining balances. Success means users can answer “can I spend this?” quickly without building a budget from scratch.

## Positioning

A budgeting app built around a single, easy-to-follow 60/30/10 allocation system that gives users instant spending boundaries instead of requiring manual budgeting from scratch.

## Operating Context

- Public landing with interactive demo calculator (live `/` and print-tech preview `/v1`)
- Clerk auth at `/sign-in` and `/sign-up`
- Authenticated operate flows: dashboard balances, add income, add expense by category, transaction history, allocation settings
- Stack: Next.js App Router, Tailwind, shadcn/Base UI, Clerk, Drizzle/Postgres, GSAP micro-interactions

## Capabilities and Constraints

- Preserve all existing functionality, routing, authentication, and business logic
- Visual redesigns must not change product behavior or invent new features
- Parallel design preview at `/v1/*` may coexist with the live app until a direction is chosen
- Terminology: Needs / Wants / Savings; allocations must total 100%

## Brand Commitments

- Name: **60-30-10**
- Voice: calm, trustworthy, educational — simplifies personal finance without unrealistic promises
- Binding accent: keep the existing orange as the primary brand accent (use sparingly for primary actions, active nav, progress, important highlights)
- Intended visual direction: print-tech / editorial (atmosphere and craft only — not a change to product behavior)

## Evidence on Hand

- Working app: calculator, dashboard, income/expense forms, history, settings
- Print-tech exploration: `/v1` routes and `designs/v1/DESIGN.md`
- No customer testimonials, logos, reviews, usage statistics, or third-party financial claims — do not invent any

## Product Principles

1. **Instant boundaries** — Prefer clear remaining amounts and bucket limits over complex planning tools.
2. **One rule, taught simply** — Center the product and copy on 60/30/10; educate without jargon or hype.
3. **Calm trust** — Interfaces and language should feel serious and steady, never playful fintech theater.
4. **Behavior over decoration** — Visual systems may evolve; functionality, routes, auth, and logic stay intact.
5. **Honest surfaces** — Never fabricate social proof, metrics, or guarantees about financial outcomes.

## Accessibility & Inclusion

Mobile-first and responsive. WCAG-conscious: accessible contrast, keyboard navigation, and respect for reduced motion.
