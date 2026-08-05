# 60-30-10

Minimal personal finance app based on the **60/30/10** budgeting rule. Guests can try a live calculator; signed-in users track income, expenses, and remaining balances.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Clerk authentication
- Supabase PostgreSQL + Drizzle ORM
- React Hook Form + Zod
- GSAP (subtle micro-interactions)

## Setup

### 1. Install

```bash
pnpm install
```

### 2. Environment

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Where to get it |
|----------|-----------------|
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` | [Clerk Dashboard](https://dashboard.clerk.com) → API Keys |
| `DATABASE_URL` | Supabase → Project Settings → Database → Connection string (URI) |

In the Clerk dashboard, set sign-in/sign-up URLs to `/sign-in` and `/sign-up`, and after-auth redirects to `/dashboard`.

### 3. Database

Apply the Drizzle migration to your Supabase Postgres database:

```bash
pnpm db:migrate
```

Or push the schema directly during local setup:

```bash
pnpm db:push
```

### 4. Run

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm db:generate` | Generate migrations from schema |
| `pnpm db:migrate` | Run migrations |
| `pnpm db:push` | Push schema to database |
| `pnpm db:studio` | Open Drizzle Studio |

## App routes

| Route | Access |
|-------|--------|
| `/` | Public landing + calculator |
| `/sign-in`, `/sign-up` | Clerk auth |
| `/dashboard` | Budget cards (allocated / spent / remaining) |
| `/income` | Add income |
| `/expenses` | Add expense by category |
| `/history` | Chronological transactions |
| `/settings` | Edit allocation % (must total 100) |

## Budget model

- Money is stored as **integer cents**
- Allocations are derived: `totalIncome × percent / 100`
- Spent is the sum of expenses per category (`needs` \| `wants` \| `savings`)
- Remaining can go negative when overspent
