"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { createIncome, updateIncome } from "@/actions/income";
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
  majorUnitsToUsdCents,
  SUPPORTED_CURRENCIES,
  ZERO_DECIMAL_CURRENCIES,
} from "@/lib/currency";
import { getTodayDateString } from "@/lib/date";
import { centsToDollars } from "@/lib/money";
import { incomeSchema, type IncomeInput } from "@/lib/validations";

type IncomeFormProps = {
  mode?: "create" | "edit";
  incomeId?: string;
  defaultValues?: Partial<IncomeInput>;
  onSuccess?: () => void;
  onCancel?: () => void;
  dashboardHref?: string;
  historyHref?: string;
};

export function IncomeForm({
  mode = "create",
  incomeId,
  defaultValues,
  onSuccess,
  onCancel,
  dashboardHref = "/dashboard",
  historyHref = "/history",
}: IncomeFormProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [justSaved, setJustSaved] = useState(false);
  const isEdit = mode === "edit";
  const { currency, rates } = useCurrency();
  const symbol =
    SUPPORTED_CURRENCIES.find((c) => c.code === currency)?.symbol ?? currency;
  const zeroDecimal = ZERO_DECIMAL_CURRENCIES.has(currency);
  const resetDate = defaultValues?.date ?? getTodayDateString();

  const form = useForm<IncomeInput>({
    resolver: zodResolver(incomeSchema),
    defaultValues: {
      amount: defaultValues?.amount ?? (undefined as unknown as number),
      source: defaultValues?.source ?? "",
      date: resetDate,
    },
  });

  function onSubmit(values: IncomeInput) {
    startTransition(async () => {
      const usdAmount = centsToDollars(
        majorUnitsToUsdCents(values.amount, currency, rates)
      );
      const payload = { ...values, amount: usdAmount };

      const result = isEdit
        ? await updateIncome(incomeId!, payload)
        : await createIncome(payload);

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
          <FieldLabel htmlFor="income-amount">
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
              id="income-amount"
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

      {!isEdit && justSaved ? (
        <EntryFollowUp
          dashboardHref={dashboardHref}
          historyHref={historyHref}
        />
      ) : null}
    </form>
  );
}
