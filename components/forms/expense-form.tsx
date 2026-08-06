"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

import { createExpense, updateExpense } from "@/actions/expenses";
import { EntryFollowUp } from "@/components/forms/entry-follow-up";
import { useCurrency } from "@/components/providers/currency-provider";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  majorUnitsToUsdCents,
  SUPPORTED_CURRENCIES,
  ZERO_DECIMAL_CURRENCIES,
} from "@/lib/currency";
import { getTodayDateString } from "@/lib/date";
import { centsToDollars } from "@/lib/money";
import { expenseSchema, type ExpenseInput } from "@/lib/validations";

type ExpenseFormProps = {
  mode?: "create" | "edit";
  expenseId?: string;
  defaultValues?: Partial<ExpenseInput>;
  onSuccess?: () => void;
  onCancel?: () => void;
  /** Month-aware hrefs for post-create follow-up (create mode only). */
  dashboardHref?: string;
  historyHref?: string;
};

export function ExpenseForm({
  mode = "create",
  expenseId,
  defaultValues,
  onSuccess,
  onCancel,
  dashboardHref = "/dashboard",
  historyHref = "/history",
}: ExpenseFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [justSaved, setJustSaved] = useState(false);
  const isEdit = mode === "edit";
  const { currency, rates } = useCurrency();
  const symbol =
    SUPPORTED_CURRENCIES.find((c) => c.code === currency)?.symbol ?? currency;
  const zeroDecimal = ZERO_DECIMAL_CURRENCIES.has(currency);
  const resetDate = defaultValues?.date ?? getTodayDateString();

  const form = useForm<ExpenseInput>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      amount: defaultValues?.amount ?? (undefined as unknown as number),
      category: defaultValues?.category ?? "needs",
      description: defaultValues?.description ?? "",
      date: resetDate,
    },
  });

  function onSubmit(values: ExpenseInput) {
    startTransition(async () => {
      const usdAmount = centsToDollars(
        majorUnitsToUsdCents(values.amount, currency, rates)
      );
      const payload = { ...values, amount: usdAmount };

      const result = isEdit
        ? await updateExpense(expenseId!, payload)
        : await createExpense(payload);

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(isEdit ? "Expense updated" : "Expense added");

      if (isEdit) {
        onSuccess?.();
      } else {
        form.reset({
          amount: undefined as unknown as number,
          category: "needs",
          description: "",
          date: resetDate,
        });
        setJustSaved(true);
        router.refresh();
      }
    });
  }

  return (
    <form
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
      className="space-y-5"
    >
      <FieldGroup>
        <Field data-invalid={!!form.formState.errors.amount}>
          <FieldLabel htmlFor="expense-amount">
            Amount ({currency})
          </FieldLabel>
          <div className="relative">
            <span
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-sm text-muted-foreground"
              aria-hidden
            >
              {symbol}
            </span>
            <Input
              id="expense-amount"
              type="number"
              step={zeroDecimal ? "1" : "0.01"}
              min="0"
              inputMode="decimal"
              placeholder={zeroDecimal ? "0" : "0.00"}
              className="pl-8 tabular-nums"
              aria-invalid={!!form.formState.errors.amount}
              {...form.register("amount", { valueAsNumber: true })}
            />
          </div>
          <FieldError errors={[form.formState.errors.amount]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.category}>
          <FieldLabel htmlFor="expense-category">Category</FieldLabel>
          <Controller
            control={form.control}
            name="category"
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(value) => {
                  if (value) field.onChange(value);
                }}
              >
                <SelectTrigger
                  id="expense-category"
                  className="w-full"
                  aria-invalid={!!form.formState.errors.category}
                >
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="needs">Needs</SelectItem>
                  <SelectItem value="wants">Wants</SelectItem>
                  <SelectItem value="savings">Savings</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
          <FieldError errors={[form.formState.errors.category]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.description}>
          <FieldLabel htmlFor="expense-description">Description</FieldLabel>
          <Input
            id="expense-description"
            placeholder="Groceries, rent…"
            aria-invalid={!!form.formState.errors.description}
            {...form.register("description")}
          />
          <FieldError errors={[form.formState.errors.description]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.date}>
          <FieldLabel htmlFor="expense-date">Date</FieldLabel>
          <Input
            id="expense-date"
            type="date"
            className="tabular-nums"
            aria-invalid={!!form.formState.errors.date}
            {...form.register("date")}
          />
          <FieldError errors={[form.formState.errors.date]} />
        </Field>
      </FieldGroup>

      <div className="flex items-center gap-2">
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
          {pending ? "Saving…" : isEdit ? "Save changes" : "Add expense"}
        </Button>
        {isEdit && onCancel ? (
          <Button
            type="button"
            variant="outline"
            disabled={pending}
            onClick={onCancel}
          >
            Cancel
          </Button>
        ) : null}
      </div>

      {!isEdit && justSaved ? (
        <EntryFollowUp
          dashboardHref={dashboardHref}
          historyHref={historyHref}
        />
      ) : null}
    </form>
  );
}
