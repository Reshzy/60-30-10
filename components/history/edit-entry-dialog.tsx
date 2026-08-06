"use client";

import { ExpenseForm } from "@/components/forms/expense-form";
import { IncomeForm } from "@/components/forms/income-form";
import { useCurrency } from "@/components/providers/currency-provider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { convertUsdCentsTo, ZERO_DECIMAL_CURRENCIES } from "@/lib/currency";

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
  const { currency, rates } = useCurrency();
  const digits = ZERO_DECIMAL_CURRENCIES.has(currency) ? 0 : 2;
  const amountInPreferred = Number(
    convertUsdCentsTo(item.amount, currency, rates).toFixed(digits)
  );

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
              amount: amountInPreferred,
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
              amount: amountInPreferred,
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
