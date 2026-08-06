"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { createIncome, updateIncome } from "@/actions/income";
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
import { dollarsToCents } from "@/lib/money";
import { getTodayDateString } from "@/lib/date";
import { incomeSchema, type IncomeInput } from "@/lib/validations";

type IncomeFormProps = {
  mode?: "create" | "edit";
  incomeId?: string;
  defaultValues?: Partial<IncomeInput>;
  onSuccess?: () => void;
  onCancel?: () => void;
};

export function IncomeForm({
  mode = "create",
  incomeId,
  defaultValues,
  onSuccess,
  onCancel,
}: IncomeFormProps) {
  const [pending, startTransition] = useTransition();
  const isEdit = mode === "edit";
  const { currency, format } = useCurrency();

  const form = useForm<IncomeInput>({
    resolver: zodResolver(incomeSchema),
    defaultValues: {
      amount: defaultValues?.amount ?? (undefined as unknown as number),
      source: defaultValues?.source ?? "",
      date: defaultValues?.date ?? getTodayDateString(),
    },
  });

  const watchedAmount = useWatch({ control: form.control, name: "amount" });
  const showConvertedHint =
    currency !== "USD" && Number.isFinite(watchedAmount) && watchedAmount > 0;

  function onSubmit(values: IncomeInput) {
    startTransition(async () => {
      const result = isEdit
        ? await updateIncome(incomeId!, values)
        : await createIncome(values);

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(isEdit ? "Income updated" : "Income added");

      if (isEdit) {
        onSuccess?.();
      } else {
        form.reset({
          amount: undefined as unknown as number,
          source: "",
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
          <FieldLabel htmlFor="income-amount">Amount</FieldLabel>
          <Input
            id="income-amount"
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

        <Field data-invalid={!!form.formState.errors.source}>
          <FieldLabel htmlFor="income-source">Source (optional)</FieldLabel>
          <Input
            id="income-source"
            placeholder="Salary, freelance…"
            aria-invalid={!!form.formState.errors.source}
            {...form.register("source")}
          />
          <FieldError errors={[form.formState.errors.source]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.date}>
          <FieldLabel htmlFor="income-date">Date</FieldLabel>
          <Input
            id="income-date"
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
          {pending ? "Saving…" : isEdit ? "Save changes" : "Add income"}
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
