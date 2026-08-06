import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { ExpenseForm } from "@/components/forms/expense-form";
import { TransactionList } from "@/components/history/transaction-list";
import { FigLabel } from "@/components/v1/marginalia";
import { formatMonthLabel, getCurrentMonthParam } from "@/lib/date";
import { getExpenseHistory } from "@/lib/queries";

export const metadata = {
  title: "Expenses",
};

export default async function ExpensesPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/expenses");

  const month = getCurrentMonthParam();
  const items = await getExpenseHistory(userId, { month });

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="space-y-3">
        <FigLabel figure="03" title="Expense Entry" meta="Debit" />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          Add expense
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose a category so balances update on your dashboard right away.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="border border-border bg-card/20">
          <div className="border-b border-border px-4 py-3 sm:px-5">
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              Expense · Needs / Wants / Savings
            </p>
          </div>
          <div className="px-4 py-5 sm:px-5">
            <ExpenseForm />
          </div>
        </div>

        <div className="space-y-3">
          <FigLabel
            figure="03a"
            title="This Month"
            meta={formatMonthLabel(month)}
          />
          <TransactionList
            items={items}
            emptyMessage="No expenses logged this month yet."
          />
        </div>
      </div>
    </div>
  );
}
