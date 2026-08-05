"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

export function BudgetCalculator() {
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
    <Card className="shadow-soft border-border/70">
      <CardHeader className="gap-1.5">
        <CardTitle className="text-xl">Try the calculator</CardTitle>
        <CardDescription>
          Enter income and adjust the split. Nothing is saved until you start
          tracking.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="demo-income">Monthly income</Label>
          <Input
            id="demo-income"
            inputMode="decimal"
            placeholder="5000"
            value={income}
            onChange={(event) => setIncome(event.target.value)}
            className="h-11 text-base tabular-nums"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <PercentField
            id="needs"
            label="Needs"
            value={needs}
            onChange={setNeeds}
          />
          <PercentField
            id="wants"
            label="Wants"
            value={wants}
            onChange={setWants}
          />
          <PercentField
            id="savings"
            label="Savings"
            value={savings}
            onChange={setSavings}
          />
        </div>

        <p
          className={cn(
            "text-sm",
            isValidTotal ? "text-muted-foreground" : "text-destructive"
          )}
        >
          Total: {total}%{isValidTotal ? "" : " — must equal 100%"}
        </p>

        <div className="grid gap-3 sm:grid-cols-3">
          <AllocationPreview
            label="Needs"
            percent={needs}
            amount={allocations.needs}
          />
          <AllocationPreview
            label="Wants"
            percent={wants}
            amount={allocations.wants}
          />
          <AllocationPreview
            label="Savings"
            percent={savings}
            amount={allocations.savings}
          />
        </div>

        <Link
          href="/sign-up"
          className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
        >
          Start Tracking
        </Link>
      </CardContent>
    </Card>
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
      <Label htmlFor={id}>{label} %</Label>
      <Input
        id={id}
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={(event) => onChange(clampPercent(Number(event.target.value)))}
        className="tabular-nums"
      />
    </div>
  );
}

function AllocationPreview({
  label,
  percent,
  amount,
}: {
  label: string;
  percent: number;
  amount: number;
}) {
  return (
    <div className="rounded-xl border border-border/70 bg-muted/40 px-4 py-3">
      <p className="text-sm text-muted-foreground">
        {label} · {percent}%
      </p>
      <p className="mt-1 text-xl font-semibold tracking-tight">
        <CountUp valueCents={dollarsToCents(amount)} duration={0.55} />
      </p>
    </div>
  );
}
