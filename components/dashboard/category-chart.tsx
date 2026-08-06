"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { centsToDollars, formatCurrency } from "@/lib/money";

export type CategoryChartDatum = {
  title: string;
  allocated: number;
  spent: number;
  overspent: boolean;
};

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: { name: string; value: number }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-[2px] border border-border bg-popover px-3 py-2 font-mono text-[10px] tracking-[0.08em] text-popover-foreground uppercase shadow-md">
      <p className="mb-1 text-muted-foreground">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="tabular-nums normal-case">
          {entry.name}: {formatCurrency(Math.round(entry.value * 100))}
        </p>
      ))}
    </div>
  );
}

export function CategoryChart({ data }: { data: CategoryChartDatum[] }) {
  const chartData = data.map((d) => ({
    name: d.title,
    Allocated: centsToDollars(d.allocated),
    Spent: centsToDollars(d.spent),
    overspent: d.overspent,
  }));

  const tickStyle = {
    fill: "var(--muted-foreground)",
    fontSize: 10,
    fontFamily: "var(--font-mono)",
    textTransform: "uppercase" as const,
    letterSpacing: "0.08em",
  };

  return (
    <div className="h-56 w-full sm:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ left: 0, right: 16, top: 8, bottom: 0 }}
          barGap={4}
        >
          <CartesianGrid
            horizontal={false}
            stroke="var(--border)"
            strokeDasharray="2 4"
          />
          <XAxis
            type="number"
            tickFormatter={(value: number) => `$${value}`}
            tick={tickStyle}
            axisLine={{ stroke: "var(--border)" }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={72}
            tick={tickStyle}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "var(--muted)", opacity: 0.4 }}
            content={<ChartTooltip />}
          />
          <Bar
            dataKey="Allocated"
            fill="var(--muted-foreground)"
            fillOpacity={0.2}
            radius={0}
            barSize={16}
            isAnimationActive={false}
          />
          <Bar dataKey="Spent" radius={0} barSize={16} isAnimationActive={false}>
            {chartData.map((entry) => (
              <Cell
                key={entry.name}
                fill={entry.overspent ? "var(--destructive)" : "var(--primary)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
