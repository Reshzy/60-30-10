import { desc, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { expenses, incomes, settings, type ExpenseCategory } from "@/db/schema";
import { computeBudgetSummary, type BudgetSummary } from "@/lib/budget";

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

export async function getBudgetSummary(userId: string): Promise<BudgetSummary> {
  const userSettings = await ensureUserSettings(userId);

  const [incomeRow] = await db
    .select({
      total: sql<number>`coalesce(sum(${incomes.amount}), 0)::int`,
    })
    .from(incomes)
    .where(eq(incomes.userId, userId));

  const spentRows = await db
    .select({
      category: expenses.category,
      total: sql<number>`coalesce(sum(${expenses.amount}), 0)::int`,
    })
    .from(expenses)
    .where(eq(expenses.userId, userId))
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

export async function getIncomes(userId: string) {
  return db
    .select()
    .from(incomes)
    .where(eq(incomes.userId, userId))
    .orderBy(desc(incomes.createdAt));
}

export async function getExpenses(userId: string) {
  return db
    .select()
    .from(expenses)
    .where(eq(expenses.userId, userId))
    .orderBy(desc(expenses.createdAt));
}

export async function getHistory(userId: string) {
  const [incomeRows, expenseRows] = await Promise.all([
    getIncomes(userId),
    getExpenses(userId),
  ]);

  const items = [
    ...incomeRows.map((row) => ({
      id: row.id,
      type: "income" as const,
      amount: row.amount,
      label: row.source?.trim() || "Income",
      category: null as ExpenseCategory | null,
      createdAt: row.createdAt,
    })),
    ...expenseRows.map((row) => ({
      id: row.id,
      type: "expense" as const,
      amount: row.amount,
      label: row.description,
      category: row.category,
      createdAt: row.createdAt,
    })),
  ];

  items.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  return items;
}

export async function getUserSettings(userId: string) {
  return ensureUserSettings(userId);
}
