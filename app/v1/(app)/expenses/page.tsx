import { ExpenseForm } from "@/components/forms/expense-form";
import { FigLabel } from "@/components/v1/marginalia";

export const metadata = {
  title: "Expenses",
};

export default function V1ExpensesPage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="space-y-3">
        <FigLabel figure="03" title="Expense Entry" meta="Debit" />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          Add expense
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose a category so balances update on your dashboard right away.
        </p>
      </div>

      <div className="border border-border bg-card/20">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Expense · Needs / Wants / Savings
          </p>
        </div>
        <div className="px-4 py-5 sm:px-5">
          <ExpenseForm />
        </div>
      </div>
    </div>
  );
}
