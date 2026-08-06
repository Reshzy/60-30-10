import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { MonthNav } from "@/components/dashboard/month-nav";
import { ExpenseForm } from "@/components/forms/expense-form";
import { TransactionList } from "@/components/history/transaction-list";
import { FigLabel } from "@/components/v1/marginalia";
import { OperatePageHeader } from "@/components/v1/operate-page-header";
import { RemainingStrip } from "@/components/v1/remaining-strip";
import {
  formatMonthLabel,
  getDefaultDateForMonth,
  isCurrentMonth,
  monthPath,
  normalizeMonthParam,
} from "@/lib/date";
import { getBudgetSummary, getExpenseHistory } from "@/lib/queries";

export const metadata = {
  title: "Expenses",
};

type ExpensesPageProps = {
  searchParams: Promise<{ month?: string }>;
};

export default async function ExpensesPage({ searchParams }: ExpensesPageProps) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/expenses");

  const params = await searchParams;
  const month = normalizeMonthParam(params.month);

  const [summary, items] = await Promise.all([
    getBudgetSummary(userId, month),
    getExpenseHistory(userId, { month }),
  ]);

  const hasIncome = summary.totalIncome > 0;
  const defaultDate = getDefaultDateForMonth(month);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <OperatePageHeader
        figure="03"
        figTitle="Expense Entry"
        figMeta="Debit"
        title="Add expense"
        description={
          isCurrentMonth(month)
            ? "Check what’s left, then log against Needs, Wants, or Savings."
            : `Logging for ${formatMonthLabel(month)}. Remainings reflect that period.`
        }
        actions={<MonthNav month={month} basePath="/expenses" />}
      >
        <RemainingStrip balances={summary.balances} empty={!hasIncome} />
      </OperatePageHeader>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="border border-border bg-card/20">
          <div className="border-b border-border px-4 py-3 sm:px-5">
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              Expense · Needs / Wants / Savings
            </p>
          </div>
          <div className="px-4 py-5 sm:px-5">
            <ExpenseForm
              defaultValues={{ date: defaultDate }}
              dashboardHref={monthPath("/dashboard", month)}
              historyHref={monthPath("/history", month)}
            />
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
