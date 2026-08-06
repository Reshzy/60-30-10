"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import { CountUp } from "@/components/motion/count-up";
import { useCurrency } from "@/components/providers/currency-provider";
import type { ExpenseCategory } from "@/db/schema";
import { cn } from "@/lib/utils";

import { EntryRowActions } from "./entry-row-actions";

export type HistoryItem = {
  id: string;
  type: "income" | "expense";
  amount: number;
  label: string;
  category: ExpenseCategory | null;
  date: string;
  /** Raw income source, used to prefill the edit form. */
  source?: string | null;
  /** Raw expense description, used to prefill the edit form. */
  description?: string;
};

const categoryLabel: Record<ExpenseCategory, string> = {
  needs: "Needs",
  wants: "Wants",
  savings: "Savings",
};

function formatEntryDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function TransactionList({
  items,
  variant = "full",
  emptyMessage = "No transactions yet. Add income or an expense to get started.",
}: {
  items: HistoryItem[];
  variant?: "full" | "compact";
  emptyMessage?: string;
}) {
  const { currency } = useCurrency();
  const listRef = useRef<HTMLUListElement>(null);
  const showActions = variant === "full";

  useEffect(() => {
    const el = listRef.current;
    if (!el || items.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rows = el.querySelectorAll<HTMLElement>("[data-history-item]");
    const ctx = gsap.context(() => {
      gsap.from(rows, {
        opacity: 0,
        y: 10,
        duration: 0.4,
        stagger: 0.04,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, el);

    return () => ctx.revert();
  }, [items, currency]);

  if (items.length === 0) {
    return (
      <p className="rounded-[2px] border border-dashed border-border bg-card/10 px-4 py-10 text-center text-sm text-muted-foreground">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul
      ref={listRef}
      className="divide-y divide-border rounded-[2px] border border-border bg-card/20"
    >
      {items.map((item) => (
        <li
          key={`${item.type}-${item.id}`}
          data-history-item
          className={cn(
            "flex items-start justify-between gap-3 px-4 py-3.5 sm:px-5",
            variant === "compact" && "py-2.5"
          )}
        >
          <div className="min-w-0">
            <p className="truncate font-medium">{item.label}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {item.type === "income"
                ? "Income"
                : item.category
                  ? categoryLabel[item.category]
                  : "Expense"}
              {" · "}
              {formatEntryDate(item.date)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <p
              className={cn(
                "font-medium tabular-nums",
                item.type === "income"
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {item.type === "income" ? "+" : "−"}
              <CountUp
                key={currency}
                valueCents={item.amount}
                duration={0.55}
              />
            </p>
            {showActions ? <EntryRowActions item={item} /> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
