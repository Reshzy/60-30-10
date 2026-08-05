"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { FigLabel } from "@/components/v1/marginalia";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CountUp } from "@/components/motion/count-up";
import { demoAllocate } from "@/lib/budget";
import { dollarsToCents } from "@/lib/money";
import { cn } from "@/lib/utils";

function clampPercent(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function V1BudgetCalculator() {
  const [income, setIncome] = useState("5000");
  const [needs, setNeeds] = useState(60);
  const [wants, setWants] = useState(30);
  const [savings, setSavings] = useState(10);

  const incomeValue = Number(income.replace(/[$,\s]/g, "")) || 0;
  const total = needs + wants + savings;
  const isValidTotal = total === 100;

  const allocations = useMemo(
    () => demoAllocate(incomeValue, needs, wants, savings),
    [incomeValue, needs, wants, savings]
  );

  return (
    <section
      id="calculator"
      className="mx-auto w-full max-w-6xl scroll-mt-8 space-y-4 px-4 sm:px-6"
    >
      <FigLabel figure="02" title="Allocation Calculator" meta="Unsaved · Demo" />

      <div className="border border-border bg-card/30">
        <div className="border-b border-border px-4 py-4 sm:px-6">
          <h2 className="font-display text-xl font-semibold tracking-[-0.03em] sm:text-2xl">
            Try the calculator
          </h2>
          <p className="mt-1 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Enter income and adjust the split. Nothing is saved until you start
            tracking.
          </p>
        </div>

        <div className="space-y-6 px-4 py-6 sm:px-6">
          <div className="space-y-2">
            <Label
              htmlFor="v1-demo-income"
              className="font-mono text-[10px] tracking-[0.12em] uppercase"
            >
              Monthly income
            </Label>
            <Input
              id="v1-demo-income"
              inputMode="decimal"
              placeholder="5000"
              value={income}
              onChange={(event) => setIncome(event.target.value)}
              className="h-11 rounded-[2px] border-border bg-background text-base tabular-nums"
              autoComplete="off"
            />
          </div>

          <fieldset className="space-y-4">
            <legend className="sr-only">Allocation percentages</legend>
            <div className="grid gap-4 sm:grid-cols-3">
              <PercentField
                id="v1-needs"
                label="Needs"
                value={needs}
                onChange={setNeeds}
              />
              <PercentField
                id="v1-wants"
                label="Wants"
                value={wants}
                onChange={setWants}
              />
              <PercentField
                id="v1-savings"
                label="Savings"
                value={savings}
                onChange={setSavings}
              />
            </div>
          </fieldset>

          <p
            className={cn(
              "font-mono text-xs tracking-wide",
              isValidTotal ? "text-muted-foreground" : "text-destructive"
            )}
            role="status"
            aria-live="polite"
          >
            Total: {total}%{isValidTotal ? "" : " — must equal 100%"}
          </p>

          <div
            className="grid gap-0 border border-border sm:grid-cols-3"
            aria-label="Allocation preview"
          >
            <AllocationPreview
              label="Needs"
              percent={needs}
              amount={allocations.needs}
            />
            <AllocationPreview
              label="Wants"
              percent={wants}
              amount={allocations.wants}
              className="border-t border-border sm:border-t-0 sm:border-l"
            />
            <AllocationPreview
              label="Savings"
              percent={savings}
              amount={allocations.savings}
              className="border-t border-border sm:border-t-0 sm:border-l"
            />
          </div>

          {isValidTotal ? (
            <Link
              href="/sign-up?redirect_url=%2Fv1%2Fdashboard"
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-h-11 w-full rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase sm:w-auto"
              )}
            >
              Start Tracking
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className={cn(
                buttonVariants({ size: "lg" }),
                "min-h-11 w-full rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase sm:w-auto"
              )}
            >
              Start Tracking
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function PercentField({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor={id}
        className="font-mono text-[10px] tracking-[0.12em] uppercase"
      >
        {label} %
      </Label>
      <Input
        id={id}
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={(event) => onChange(clampPercent(Number(event.target.value)))}
        className="h-11 rounded-[2px] border-border bg-background tabular-nums"
      />
    </div>
  );
}

function AllocationPreview({
  label,
  percent,
  amount,
  className,
}: {
  label: string;
  percent: number;
  amount: number;
  className?: string;
}) {
  return (
    <div className={cn("bg-muted/30 px-4 py-4", className)}>
      <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        {label} · {percent}%
      </p>
      <p className="font-display mt-2 text-2xl font-semibold tracking-[-0.03em] tabular-nums">
        <CountUp valueCents={dollarsToCents(amount)} duration={0.55} />
      </p>
    </div>
  );
}
