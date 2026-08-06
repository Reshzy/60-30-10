"use client";

import { ExpenseForm } from "@/components/forms/expense-form";
import { IncomeForm } from "@/components/forms/income-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { centsToDollars } from "@/lib/money";

import type { HistoryItem } from "./transaction-list";

export function EditEntryDialog({
  item,
  open,
  onOpenChange,
}: {
  item: HistoryItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Edit {item.type === "income" ? "income" : "expense"}
          </DialogTitle>
        </DialogHeader>
        {item.type === "income" ? (
          <IncomeForm
            mode="edit"
            incomeId={item.id}
            defaultValues={{
              amount: centsToDollars(item.amount),
              source: item.source ?? "",
              date: item.date,
            }}
            onSuccess={() => onOpenChange(false)}
            onCancel={() => onOpenChange(false)}
          />
        ) : (
          <ExpenseForm
            mode="edit"
            expenseId={item.id}
            defaultValues={{
              amount: centsToDollars(item.amount),
              category: item.category ?? "needs",
              description: item.description ?? item.label,
              date: item.date,
            }}
            onSuccess={() => onOpenChange(false)}
            onCancel={() => onOpenChange(false)}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
