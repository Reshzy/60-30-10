import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { V1BudgetCard } from "@/components/v1/budget-card";
import { FigLabel, RecordStrip } from "@/components/v1/marginalia";
import { StaggerCards } from "@/components/motion/stagger-cards";
import { CountUp } from "@/components/motion/count-up";
import { formatCurrency } from "@/lib/money";
import { getBudgetSummary } from "@/lib/queries";

export const metadata = {
  title: "Dashboard",
};

export default async function V1DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/v1/dashboard");

  const summary = await getBudgetSummary(userId);
  const { balances } = summary;

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <FigLabel figure="01" title="Budget Summary" meta="Live ledger" />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          Dashboard
        </h1>
        <RecordStrip
          items={[
            `Income ${formatCurrency(summary.totalIncome)}`,
            `Record live`,
            `Buckets 3`,
          ]}
        />
        <p className="font-mono text-xs tracking-wide text-muted-foreground">
          Spent{" "}
          <span className="text-foreground tabular-nums">
            <CountUp valueCents={summary.totalSpent} />
          </span>
          {" of "}
          <span className="text-foreground tabular-nums">
            {formatCurrency(summary.totalIncome)}
          </span>{" "}
          income
        </p>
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
    </div>
  );
}
