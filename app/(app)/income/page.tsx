import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { MonthNav } from "@/components/dashboard/month-nav";
import { IncomeForm } from "@/components/forms/income-form";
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
import { getBudgetSummary, getIncomeHistory } from "@/lib/queries";

export const metadata = {
  title: "Income",
};

type IncomePageProps = {
  searchParams: Promise<{ month?: string }>;
};

export default async function IncomePage({ searchParams }: IncomePageProps) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/income");

  const params = await searchParams;
  const month = normalizeMonthParam(params.month);

  const [summary, items] = await Promise.all([
    getBudgetSummary(userId, month),
    getIncomeHistory(userId, { month }),
  ]);

  const hasIncome = summary.totalIncome > 0;
  const defaultDate = getDefaultDateForMonth(month);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <OperatePageHeader
        figure="02"
        figTitle="Income Entry"
        figMeta="Credit"
        title="Add income"
        description={
          isCurrentMonth(month)
            ? "Pay is split by your allocation. Remainings below update after you save."
            : `Logging for ${formatMonthLabel(month)}. Split uses that period’s income.`
        }
        actions={<MonthNav month={month} basePath="/income" />}
      >
        <RemainingStrip balances={summary.balances} empty={!hasIncome} />
      </OperatePageHeader>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="border border-border bg-card/20">
          <div className="border-b border-border px-4 py-3 sm:px-5">
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              Income · Amount required · Source optional
            </p>
          </div>
          <div className="px-4 py-5 sm:px-5">
            <IncomeForm
              defaultValues={{ date: defaultDate }}
              dashboardHref={monthPath("/dashboard", month)}
              historyHref={monthPath("/history", month)}
            />
          </div>
        </div>

        <div className="space-y-3">
          <FigLabel
            figure="02a"
            title="This Month"
            meta={formatMonthLabel(month)}
          />
          <TransactionList
            items={items}
            emptyMessage="No income logged this month yet."
          />
        </div>
      </div>
    </div>
  );
}
