"use client";

import { CountUp } from "@/components/motion/count-up";
import type { CategoryBalances } from "@/lib/budget";
import { cn } from "@/lib/utils";

const BUCKETS = [
  { key: "needs" as const, label: "Needs" },
  { key: "wants" as const, label: "Wants" },
  { key: "savings" as const, label: "Savings" },
];

type RemainingStripProps = {
  balances: CategoryBalances;
  /** No income allocated for the period — show unlock copy instead of zeros. */
  empty?: boolean;
  className?: string;
};

export function RemainingStrip({
  balances,
  empty = false,
  className,
}: RemainingStripProps) {
  if (empty) {
    return (
      <div
        role="status"
        className={cn(
          "border-y border-border py-2 font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase",
          className
        )}
      >
        Remainings unlock after income for this period
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-label="Remaining by bucket"
      className={cn(
        "grid grid-cols-3 divide-x divide-border border-y border-border",
        className
      )}
    >
      {BUCKETS.map(({ key, label }) => {
        const remaining = balances[key].remaining;
        const overspent = remaining < 0;
        return (
          <div key={key} className="px-3 py-2.5 sm:px-4">
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              {label}
            </p>
            <p
              className={cn(
                "mt-1 font-display text-lg font-semibold tracking-[-0.03em] tabular-nums sm:text-xl",
                overspent ? "text-destructive" : "text-foreground"
              )}
            >
              <CountUp valueCents={remaining} />
            </p>
            <p
              className={cn(
                "mt-0.5 font-mono text-[10px] tracking-[0.1em] uppercase",
                overspent ? "text-destructive" : "text-muted-foreground"
              )}
            >
              {overspent ? "Overspent" : "Left"}
            </p>
          </div>
        );
      })}
    </div>
  );
}
