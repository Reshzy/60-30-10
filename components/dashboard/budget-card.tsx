"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { AnimatedProgress } from "@/components/motion/animated-progress";
import { CountUp } from "@/components/motion/count-up";
import { formatCurrency } from "@/lib/money";
import { cn } from "@/lib/utils";

type BudgetCardProps = {
  title: string;
  percent: number;
  allocated: number;
  spent: number;
  remaining: number;
};

export function BudgetCard({
  title,
  percent,
  allocated,
  spent,
  remaining,
}: BudgetCardProps) {
  const progress =
    allocated > 0 ? Math.min(100, (spent / allocated) * 100) : spent > 0 ? 100 : 0;
  const overspent = remaining < 0;

  return (
    <Card
      data-stagger-item
      className="shadow-soft border-border/70 transition-transform duration-200 will-change-transform hover:-translate-y-0.5"
    >
      <CardHeader className="pb-3">
        <CardDescription>
          {title} · {percent}%
        </CardDescription>
        <CardTitle className="text-2xl font-semibold tracking-tight">
          <CountUp valueCents={remaining} />
        </CardTitle>
        <p
          className={cn(
            "text-sm",
            overspent ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {overspent ? "Overspent" : "Remaining"}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <AnimatedProgress
          value={progress}
          barClassName={overspent ? "bg-destructive" : undefined}
        />
        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-muted-foreground">Allocated</dt>
            <dd className="mt-0.5 font-medium tabular-nums">
              {formatCurrency(allocated)}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Spent</dt>
            <dd className="mt-0.5 font-medium tabular-nums">
              {formatCurrency(spent)}
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
