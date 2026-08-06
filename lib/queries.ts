import { and, desc, eq, gte, lte, sql } from "drizzle-orm";

import { db } from "@/db";
import {
  expenses,
  incomes,
  settings,
  type Expense,
  type ExpenseCategory,
  type Income,
} from "@/db/schema";
import { computeBudgetSummary, type BudgetSummary } from "@/lib/budget";
import { getMonthRange } from "@/lib/date";

export async function ensureUserSettings(userId: string) {
  const existing = await db.query.settings.findFirst({
    where: eq(settings.userId, userId),
  });

  if (existing) return existing;

  const [created] = await db
    .insert(settings)
    .values({
      userId,
      needsPercent: 60,
      wantsPercent: 30,
      savingsPercent: 10,
      preferredCurrency: "USD",
      pageTransition: "fade",
    })
    .onConflictDoNothing()
    .returning();

  if (created) return created;

  const fallback = await db.query.settings.findFirst({
    where: eq(settings.userId, userId),
  });

  if (!fallback) {
    throw new Error("Failed to create user settings");
  }

  return fallback;
}

export async function getBudgetSummary(
  userId: string,
  monthParam?: string | null
): Promise<BudgetSummary> {
  const userSettings = await ensureUserSettings(userId);
  const { start, end } = getMonthRange(monthParam);

  const [incomeRow] = await db
    .select({
      total: sql<number>`coalesce(sum(${incomes.amount}), 0)::int`,
    })
    .from(incomes)
    .where(
      and(
        eq(incomes.userId, userId),
        gte(incomes.date, start),
        lte(incomes.date, end)
      )
    );

  const spentRows = await db
    .select({
      category: expenses.category,
      total: sql<number>`coalesce(sum(${expenses.amount}), 0)::int`,
    })
    .from(expenses)
    .where(
      and(
        eq(expenses.userId, userId),
        gte(expenses.date, start),
        lte(expenses.date, end)
      )
    )
    .groupBy(expenses.category);

  const spentByCategory: Record<ExpenseCategory, number> = {
    needs: 0,
    wants: 0,
    savings: 0,
  };

  for (const row of spentRows) {
    spentByCategory[row.category] = Number(row.total);
  }

  return computeBudgetSummary({
    totalIncomeCents: Number(incomeRow?.total ?? 0),
    spentByCategory,
    settings: userSettings,
  });
}

/** Whether the user has any income/expense rows at all, regardless of month. */
export async function hasAnyActivity(userId: string): Promise<boolean> {
  const [incomeRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(incomes)
    .where(eq(incomes.userId, userId));
  if (Number(incomeRow?.count ?? 0) > 0) return true;

  const [expenseRow] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(expenses)
    .where(eq(expenses.userId, userId));
  return Number(expenseRow?.count ?? 0) > 0;
}

export async function getIncomes(
  userId: string,
  opts?: { month?: string | null; limit?: number }
) {
  const conditions = [eq(incomes.userId, userId)];
  if (opts?.month) {
    const { start, end } = getMonthRange(opts.month);
    conditions.push(gte(incomes.date, start), lte(incomes.date, end));
  }

  const query = db
    .select()
    .from(incomes)
    .where(and(...conditions))
    .orderBy(desc(incomes.date), desc(incomes.createdAt));

  if (opts?.limit) {
    return query.limit(opts.limit);
  }
  return query;
}

export async function getExpenses(
  userId: string,
  opts?: { month?: string | null; limit?: number }
) {
  const conditions = [eq(expenses.userId, userId)];
  if (opts?.month) {
    const { start, end } = getMonthRange(opts.month);
    conditions.push(gte(expenses.date, start), lte(expenses.date, end));
  }

  const query = db
    .select()
    .from(expenses)
    .where(and(...conditions))
    .orderBy(desc(expenses.date), desc(expenses.createdAt));

  if (opts?.limit) {
    return query.limit(opts.limit);
  }
  return query;
}

export type HistoryRow = {
  id: string;
  type: "income" | "expense";
  amount: number;
  label: string;
  category: ExpenseCategory | null;
  date: string;
  createdAt: Date;
  /** Raw income source, undefined for expense rows. Used to prefill edit forms. */
  source?: string | null;
  /** Raw expense description, undefined for income rows. Used to prefill edit forms. */
  description?: string;
};

export function toIncomeHistoryRow(row: Income): HistoryRow {
  return {
    id: row.id,
    type: "income",
    amount: row.amount,
    label: row.source?.trim() || "Income",
    category: null,
    date: row.date,
    createdAt: row.createdAt,
    source: row.source,
  };
}

export function toExpenseHistoryRow(row: Expense): HistoryRow {
  return {
    id: row.id,
    type: "expense",
    amount: row.amount,
    label: row.description,
    category: row.category,
    date: row.date,
    createdAt: row.createdAt,
    description: row.description,
  };
}

function sortHistoryRows(items: HistoryRow[]) {
  items.sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return b.createdAt.getTime() - a.createdAt.getTime();
  });
  return items;
}

/**
 * Combined income + expense ledger. Pass `month` ("YYYY-MM") to scope to a
 * single period, or omit for the full all-time ledger.
 */
export async function getHistory(
  userId: string,
  opts?: { month?: string | null; limit?: number }
): Promise<HistoryRow[]> {
  const [incomeRows, expenseRows] = await Promise.all([
    getIncomes(userId, { month: opts?.month }),
    getExpenses(userId, { month: opts?.month }),
  ]);

  const items = sortHistoryRows([
    ...incomeRows.map(toIncomeHistoryRow),
    ...expenseRows.map(toExpenseHistoryRow),
  ]);

  return opts?.limit ? items.slice(0, opts.limit) : items;
}

/** Income-only ledger for a given month, newest first. */
export async function getIncomeHistory(
  userId: string,
  opts?: { month?: string | null; limit?: number }
): Promise<HistoryRow[]> {
  const rows = await getIncomes(userId, opts);
  return sortHistoryRows(rows.map(toIncomeHistoryRow));
}

/** Expense-only ledger for a given month, newest first. */
export async function getExpenseHistory(
  userId: string,
  opts?: { month?: string | null; limit?: number }
): Promise<HistoryRow[]> {
  const rows = await getExpenses(userId, opts);
  return sortHistoryRows(rows.map(toExpenseHistoryRow));
}

export async function getUserSettings(userId: string) {
  return ensureUserSettings(userId);
}
