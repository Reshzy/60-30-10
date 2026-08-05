# 60-30-10 Budget App

## Overview

A minimal personal finance web application based on the **60-30-10 budgeting rule**.

Users can:
- Add income
- Automatically split income into Needs, Wants, and Savings
- Record expenses
- Track remaining balances
- Customize allocation percentages (must total 100%)

Guests can use an interactive calculator on the landing page, while registered users unlock persistent budgeting features.

---

# Tech Stack

## Frontend
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui
- Lucide React
- GSAP (micro-interactions)

## Backend
- Supabase PostgreSQL

## ORM
- Drizzle ORM

## Forms & Validation
- React Hook Form
- Zod

## Authentication
- Clerk

## Deployment
- Vercel

---

# Guest Experience

Landing page includes:

- Interactive income calculator
- Live 60/30/10 allocation preview
- Adjustable percentages
- No account required

Guests cannot:

- Save transactions
- View dashboard
- Keep history

CTA:
**Start Tracking** → Clerk authentication.

---

# Authenticated Features

## Dashboard

Three budget cards:

- Needs
- Wants
- Savings

Each card displays:
- Allocated
- Spent
- Remaining
- Progress bar

---

## Income

Fields:

- Amount
- Source (optional)

Automatically allocates according to user settings.

---

## Expense

Fields:

- Amount
- Category
- Description

Updates balances immediately.

---

## History

Chronological transaction list:

- Income
- Expenses

---

## Settings

Editable percentages:

- Needs
- Wants
- Savings

Validation:
Percentages must total exactly **100%**.

---

# Database

## incomes

- id
- userId
- amount
- source
- createdAt

## expenses

- id
- userId
- amount
- category
- description
- createdAt

## settings

- id
- userId
- needsPercent
- wantsPercent
- savingsPercent
- updatedAt

---

# Design

- Minimal
- Mobile-first
- Rounded cards
- Soft shadows
- Clean typography
- Light/Dark mode
- No charts
- Orange accent color

---

# GSAP Usage

- Card entrance
- Count-up balances
- Progress bars
- Modal transitions
- Transaction insertion
- Small button feedback

---

# MVP

- Guest calculator
- Clerk authentication
- Add income
- Auto allocation
- Add expense
- Dashboard
- Transaction history
- Editable percentages
- Responsive UI
