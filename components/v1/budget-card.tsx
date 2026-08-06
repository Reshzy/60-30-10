"use client";

import { AnimatedProgress } from "@/components/motion/animated-progress";
import { CountUp } from "@/components/motion/count-up";
import { useCurrency } from "@/components/providers/currency-provider";
import { cn } from "@/lib/utils";

type V1BudgetCardProps = {
  title: string;
  percent: number;
  allocated: number;
  spent: number;
  remaining: number;
  index: string;
};

export function V1BudgetCard({
  title,
  percent,
  allocated,
  spent,
  remaining,
  index,
}: V1BudgetCardProps) {
  const { format } = useCurrency();
  const progress =
    allocated > 0 ? Math.min(100, (spent / allocated) * 100) : spent > 0 ? 100 : 0;
  const overspent = remaining < 0;

  return (
    <article
      data-stagger-item
      className="bg-card/20"
      aria-label={
        overspent
          ? `${title}: overspent, ${format(remaining)} remaining`
          : undefined
      }
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        <span>
          Exhibit {index} — {title}
        </span>
        <span>{percent}%</span>
      </div>
      <div className="space-y-4 px-4 py-5">
        <div>
          <p
            className={cn(
              "font-display text-3xl font-semibold tracking-[-0.03em] tabular-nums",
              overspent && "text-destructive"
            )}
          >
            <CountUp valueCents={remaining} />
          </p>
          <p
            className={cn(
              "mt-1 font-mono text-[10px] tracking-[0.12em] uppercase",
              overspent ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {overspent ? "Overspent" : "Remaining"}
          </p>
        </div>
        <AnimatedProgress
          value={progress}
          aria-label={`${title} spent of allocated`}
          className="h-1 rounded-none bg-border/60"
          barClassName={cn(
            "rounded-none",
            overspent ? "bg-destructive" : "bg-primary"
          )}
        />
        <dl className="grid grid-cols-2 gap-3 border-t border-border pt-3 font-mono text-[10px] tracking-[0.08em] uppercase">
          <div>
            <dt className="text-muted-foreground">Allocated</dt>
            <dd className="mt-1 text-sm font-medium tracking-normal text-foreground normal-case tabular-nums">
              <CountUp valueCents={allocated} />
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Spent</dt>
            <dd className="mt-1 text-sm font-medium tracking-normal text-foreground normal-case tabular-nums">
              <CountUp valueCents={spent} />
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
