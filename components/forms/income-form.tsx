"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { createIncome } from "@/actions/income";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { incomeSchema, type IncomeInput } from "@/lib/validations";

export function IncomeForm() {
  const [pending, startTransition] = useTransition();

  const form = useForm<IncomeInput>({
    resolver: zodResolver(incomeSchema),
    defaultValues: {
      amount: undefined as unknown as number,
      source: "",
    },
  });

  function onSubmit(values: IncomeInput) {
    startTransition(async () => {
      const result = await createIncome(values);
      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success("Income added");
      form.reset({ amount: undefined as unknown as number, source: "" });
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
      </FieldGroup>

      <Button type="submit" disabled={pending} className="w-full sm:w-auto">
        {pending ? "Adding…" : "Add income"}
      </Button>
    </form>
  );
}
