import type { ExpenseCategory, Settings } from "@/db/schema";

export type CategoryBalances = Record<
  ExpenseCategory,
  {
    allocated: number;
    spent: number;
    remaining: number;
    percent: number;
  }
>;

export type BudgetSummary = {
  totalIncome: number;
  totalSpent: number;
  balances: CategoryBalances;
  settings: Pick<Settings, "needsPercent" | "wantsPercent" | "savingsPercent">;
};

export function allocateCents(
  totalIncomeCents: number,
  percent: number
): number {
  return Math.round((totalIncomeCents * percent) / 100);
}

export function computeBudgetSummary(input: {
  totalIncomeCents: number;
  spentByCategory: Record<ExpenseCategory, number>;
  settings: Pick<Settings, "needsPercent" | "wantsPercent" | "savingsPercent">;
}): BudgetSummary {
  const { totalIncomeCents, spentByCategory, settings } = input;

  const categories: ExpenseCategory[] = ["needs", "wants", "savings"];
  const percentMap: Record<ExpenseCategory, number> = {
    needs: settings.needsPercent,
    wants: settings.wantsPercent,
    savings: settings.savingsPercent,
  };

  const balances = {} as CategoryBalances;
  let totalSpent = 0;

  for (const category of categories) {
    const allocated = allocateCents(totalIncomeCents, percentMap[category]);
    const spent = spentByCategory[category] ?? 0;
    totalSpent += spent;
    balances[category] = {
      allocated,
      spent,
      remaining: allocated - spent,
      percent: percentMap[category],
    };
  }

  return {
    totalIncome: totalIncomeCents,
    totalSpent,
    balances,
    settings,
  };
}

export function demoAllocate(
  incomeDollars: number,
  needsPercent: number,
  wantsPercent: number,
  savingsPercent: number
) {
  const totalCents = Math.round(incomeDollars * 100);
  return {
    needs: allocateCents(totalCents, needsPercent) / 100,
    wants: allocateCents(totalCents, wantsPercent) / 100,
    savings: allocateCents(totalCents, savingsPercent) / 100,
  };
}
