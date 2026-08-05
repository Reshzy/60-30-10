"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import type { ExpenseCategory } from "@/db/schema";
import { formatCurrency } from "@/lib/money";
import { cn } from "@/lib/utils";

export type HistoryItem = {
  id: string;
  type: "income" | "expense";
  amount: number;
  label: string;
  category: ExpenseCategory | null;
  createdAt: string;
};

const categoryLabel: Record<ExpenseCategory, string> = {
  needs: "Needs",
  wants: "Wants",
  savings: "Savings",
};

export function TransactionList({ items }: { items: HistoryItem[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el || items.length === 0) return;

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
  }, [items]);

  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-border px-4 py-10 text-center text-sm text-muted-foreground">
        No transactions yet. Add income or an expense to get started.
      </p>
    );
  }

  return (
    <ul ref={listRef} className="divide-y divide-border rounded-xl border border-border/70 bg-card shadow-soft">
      {items.map((item) => (
        <li
          key={`${item.type}-${item.id}`}
          data-history-item
          className="flex items-start justify-between gap-4 px-4 py-3.5 sm:px-5"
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
              {new Date(item.createdAt).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
          <p
            className={cn(
              "shrink-0 font-medium tabular-nums",
              item.type === "income" ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {item.type === "income" ? "+" : "−"}
            {formatCurrency(item.amount)}
          </p>
        </li>
      ))}
    </ul>
  );
}
