"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createExpense, updateExpense } from "@/actions/expenses";
import { useCurrency } from "@/components/providers/currency-provider";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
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
import { dollarsToCents } from "@/lib/money";
import { getTodayDateString } from "@/lib/date";
import { expenseSchema, type ExpenseInput } from "@/lib/validations";

type ExpenseFormProps = {
  mode?: "create" | "edit";
  expenseId?: string;
  defaultValues?: Partial<ExpenseInput>;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export function ExpenseForm({
  mode = "create",
  expenseId,
  defaultValues,
  onSuccess,
  onCancel,
}: ExpenseFormProps) {
  const [pending, startTransition] = useTransition();
  const isEdit = mode === "edit";
  const { currency, format } = useCurrency();

  const form = useForm<ExpenseInput>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      amount: defaultValues?.amount ?? (undefined as unknown as number),
      category: defaultValues?.category ?? "needs",
      description: defaultValues?.description ?? "",
      date: defaultValues?.date ?? getTodayDateString(),
    },
  });

  const watchedAmount = useWatch({ control: form.control, name: "amount" });
  const showConvertedHint =
    currency !== "USD" && Number.isFinite(watchedAmount) && watchedAmount > 0;

  function onSubmit(values: ExpenseInput) {
    startTransition(async () => {
      const result = isEdit
        ? await updateExpense(expenseId!, values)
        : await createExpense(values);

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
          date: getTodayDateString(),
        });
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
          <FieldLabel htmlFor="expense-amount">Amount</FieldLabel>
          <Input
            id="expense-amount"
            type="number"
            step="0.01"
            min="0"
            inputMode="decimal"
            placeholder="0.00"
            className="tabular-nums"
            aria-invalid={!!form.formState.errors.amount}
            {...form.register("amount", { valueAsNumber: true })}
          />
          {showConvertedHint ? (
            <FieldDescription>
              ≈ {format(dollarsToCents(watchedAmount))} · amounts are entered
              and stored in USD
            </FieldDescription>
          ) : null}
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
    </form>
  );
}
