import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { redirect } from "next/navigation";

import { CategoryChart } from "@/components/dashboard/category-chart";
import { MonthNav } from "@/components/dashboard/month-nav";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { V1BudgetCard } from "@/components/v1/budget-card";
import { FigLabel, RecordStrip } from "@/components/v1/marginalia";
import { StaggerCards } from "@/components/motion/stagger-cards";
import { CountUp } from "@/components/motion/count-up";
import { buttonVariants } from "@/components/ui/button";
import {
  formatMonthLabel,
  isCurrentMonth,
  monthPath,
  normalizeMonthParam,
} from "@/lib/date";
import { getBudgetSummary, getHistory, hasAnyActivity } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Dashboard",
};

type DashboardPageProps = {
  searchParams: Promise<{ month?: string }>;
};

export default async function DashboardPage({
  searchParams,
}: DashboardPageProps) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/dashboard");

  const params = await searchParams;
  const month = normalizeMonthParam(params.month);

  const [summary, recentItems, everHadActivity] = await Promise.all([
    getBudgetSummary(userId, month),
    getHistory(userId, { month, limit: 5 }),
    hasAnyActivity(userId),
  ]);

  const { balances } = summary;
  const hasIncomeThisMonth = summary.totalIncome > 0;

  if (!hasIncomeThisMonth) {
    return (
      <div className="space-y-8">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <FigLabel
              figure="01"
              title="Budget Summary"
              meta={everHadActivity ? "No income this month" : "No income yet"}
            />
            <MonthNav month={month} />
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            {isCurrentMonth(month)
              ? "Add income to unlock boundaries"
              : `No income recorded for ${formatMonthLabel(month)}`}
          </h1>
          <RecordStrip items={["Needs · Wants · Savings"]} />
          <p className="max-w-[42ch] text-sm leading-relaxed text-muted-foreground text-pretty">
            {everHadActivity
              ? "This period is empty. Use the arrows above to browse other months, or add income below to open this one."
              : "Remaining amounts appear after you record pay. Until then, the ledger stays blank — not zero."}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href={monthPath("/income", month)}
              className={cn(
                buttonVariants({ size: "default" }),
                "min-h-11 rounded-[2px] px-4 font-mono text-[10px] tracking-[0.12em] uppercase"
              )}
            >
              Add income
            </Link>
          </div>
        </div>

        <div
          className="border border-dashed border-border bg-card/10 px-4 py-10 sm:px-6"
          role="status"
        >
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Exhibits A–C · Held
          </p>
          <p className="mt-3 max-w-[40ch] text-sm leading-relaxed text-muted-foreground">
            Needs, Wants, and Savings remainings will show here once income is
            on the books for this period.
          </p>
        </div>

        {everHadActivity ? (
          <RecentActivity
            items={recentItems}
            viewAllHref={monthPath("/history", month)}
          />
        ) : null}
      </div>
    );
  }

  const chartData = [
    { title: "Needs", allocated: balances.needs.allocated, spent: balances.needs.spent, overspent: balances.needs.remaining < 0 },
    { title: "Wants", allocated: balances.wants.allocated, spent: balances.wants.spent, overspent: balances.wants.remaining < 0 },
    { title: "Savings", allocated: balances.savings.allocated, spent: balances.savings.spent, overspent: balances.savings.remaining < 0 },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FigLabel figure="01" title="Budget Summary" />
          <MonthNav month={month} />
        </div>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          Remaining by bucket
        </h1>
        <RecordStrip
          items={[
            <>
              Income <CountUp valueCents={summary.totalIncome} />
            </>,
            `Needs ${balances.needs.percent}% · Wants ${balances.wants.percent}% · Savings ${balances.savings.percent}%`,
          ]}
        />
        <p className="font-mono text-xs tracking-wide text-muted-foreground">
          Spent{" "}
          <span className="text-foreground tabular-nums">
            <CountUp valueCents={summary.totalSpent} />
          </span>
          {" of "}
          <span className="text-foreground tabular-nums">
            <CountUp valueCents={summary.totalIncome} />
          </span>{" "}
          income
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link
            href={monthPath("/expenses", month)}
            className={cn(
              buttonVariants({ size: "default" }),
              "min-h-11 rounded-[2px] px-4 font-mono text-[10px] tracking-[0.12em] uppercase"
            )}
          >
            Log expense
          </Link>
          <Link
            href={monthPath("/income", month)}
            className={cn(
              buttonVariants({ variant: "outline", size: "default" }),
              "min-h-11 rounded-[2px] px-4 font-mono text-[10px] tracking-[0.12em] uppercase"
            )}
          >
            Add income
          </Link>
        </div>
      </div>

      <StaggerCards className="grid divide-y divide-border border border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        <V1BudgetCard
          index="A"
          title="Needs"
          percent={balances.needs.percent}
          allocated={balances.needs.allocated}
          spent={balances.needs.spent}
          remaining={balances.needs.remaining}
        />
        <V1BudgetCard
          index="B"
          title="Wants"
          percent={balances.wants.percent}
          allocated={balances.wants.allocated}
          spent={balances.wants.spent}
          remaining={balances.wants.remaining}
        />
        <V1BudgetCard
          index="C"
          title="Savings"
          percent={balances.savings.percent}
          allocated={balances.savings.allocated}
          spent={balances.savings.spent}
          remaining={balances.savings.remaining}
        />
      </StaggerCards>

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-3">
          <FigLabel figure="01a" title="Category Breakdown" />
          <div className="border border-border bg-card/20 p-4">
            <CategoryChart data={chartData} />
          </div>
        </div>
        <RecentActivity
          items={recentItems}
          viewAllHref={monthPath("/history", month)}
        />
      </div>
    </div>
  );
}
