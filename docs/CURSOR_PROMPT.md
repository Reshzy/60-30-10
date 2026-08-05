# Cursor Prompt

Build a production-quality web application named **60-30-10**.

Requirements:

- Next.js 15 App Router
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Clerk Authentication
- Supabase PostgreSQL
- Drizzle ORM
- React Hook Form
- Zod
- GSAP for subtle micro-interactions only

Architecture:
- Server Components by default
- Server Actions instead of REST APIs where possible
- Clean, modular folder structure
- Strong TypeScript typing
- Reusable UI components
- Mobile-first responsive design

Features:

1. Public landing page
   - Interactive 60/30/10 calculator
   - Live updates while typing income
   - Adjustable percentages for demonstration only
   - CTA: Start Tracking

2. Authentication
   - Clerk sign up/sign in
   - Protect dashboard routes

3. Dashboard
   - Needs, Wants, Savings cards
   - Allocated, spent, remaining
   - Animated progress bars
   - Count-up animations

4. Income
   - Add income
   - Auto-calculate allocations

5. Expenses
   - Add expense
   - Select category
   - Update balances instantly

6. History
   - Chronological transaction list

7. Settings
   - Edit allocation percentages
   - Validate total equals 100

Database tables:
- incomes
- expenses
- settings

Each record belongs to the authenticated user.

Design:
- Extremely minimal
- Inspired by Linear, Notion, Apple
- Rounded corners
- Soft shadows
- Plenty of whitespace
- No gradients
- No unnecessary charts

Code quality:
- Use best practices
- Keep components small
- Prefer composition
- Write maintainable code
- Avoid overengineering
