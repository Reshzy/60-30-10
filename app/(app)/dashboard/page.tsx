import { auth } from "@clerk/nextjs/server";
import Link from "next/link";
import { redirect } from "next/navigation";

import { V1BudgetCard } from "@/components/v1/budget-card";
import { FigLabel, RecordStrip } from "@/components/v1/marginalia";
import { StaggerCards } from "@/components/motion/stagger-cards";
import { CountUp } from "@/components/motion/count-up";
import { buttonVariants } from "@/components/ui/button";
import { formatCurrency } from "@/lib/money";
import { getBudgetSummary } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Dashboard",
};

export default async function DashboardPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/dashboard");

  const summary = await getBudgetSummary(userId);
  const { balances } = summary;
  const hasIncome = summary.totalIncome > 0;

  if (!hasIncome) {
    return (
      <div className="space-y-8">
        <div className="space-y-4">
          <FigLabel figure="01" title="Budget Summary" meta="No income yet" />
          <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            Add income to unlock boundaries
          </h1>
          <RecordStrip items={["Needs · Wants · Savings", "Awaiting first credit"]} />
          <p className="max-w-[42ch] text-sm leading-relaxed text-muted-foreground text-pretty">
            Remaining amounts appear after you record pay. Until then, the
            ledger stays blank — not zero.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href="/income"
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
            on the books.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <FigLabel figure="01" title="Budget Summary" meta="Live ledger" />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
          Remaining by bucket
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

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Link
            href="/expenses"
            className={cn(
              buttonVariants({ size: "default" }),
              "min-h-11 rounded-[2px] px-4 font-mono text-[10px] tracking-[0.12em] uppercase"
            )}
          >
            Log expense
          </Link>
          <Link
            href="/income"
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
    </div>
  );
}
