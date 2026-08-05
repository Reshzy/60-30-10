import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { BudgetCard } from "@/components/dashboard/budget-card";
import { StaggerCards } from "@/components/motion/stagger-cards";
import { CountUp } from "@/components/motion/count-up";
import { formatCurrency } from "@/lib/money";
import { getBudgetSummary } from "@/lib/queries";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const summary = await getBudgetSummary(userId);
  const { balances } = summary;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Total income{" "}
          <span className="font-medium text-foreground tabular-nums">
            {formatCurrency(summary.totalIncome)}
          </span>
          {" · "}
          Spent{" "}
          <span className="font-medium text-foreground tabular-nums">
            <CountUp valueCents={summary.totalSpent} />
          </span>
        </p>
      </div>

      <StaggerCards className="grid gap-4 md:grid-cols-3">
        <BudgetCard
          title="Needs"
          percent={balances.needs.percent}
          allocated={balances.needs.allocated}
          spent={balances.needs.spent}
          remaining={balances.needs.remaining}
        />
        <BudgetCard
          title="Wants"
          percent={balances.wants.percent}
          allocated={balances.wants.allocated}
          spent={balances.wants.spent}
          remaining={balances.wants.remaining}
        />
        <BudgetCard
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
