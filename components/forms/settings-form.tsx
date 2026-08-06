"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { updateSettings } from "@/actions/settings";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { settingsSchema, type SettingsInput } from "@/lib/validations";
import { cn } from "@/lib/utils";

type SettingsFormProps = {
  defaults: SettingsInput;
};

export function SettingsForm({ defaults }: SettingsFormProps) {
  const [pending, startTransition] = useTransition();

  const form = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: defaults,
  });

  const watched = useWatch({ control: form.control });
  const total = useMemo(() => {
    return (
      Number(watched.needsPercent || 0) +
      Number(watched.wantsPercent || 0) +
      Number(watched.savingsPercent || 0)
    );
  }, [watched.needsPercent, watched.wantsPercent, watched.savingsPercent]);

  function onSubmit(values: SettingsInput) {
    startTransition(async () => {
      const result = await updateSettings(values);
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success("Allocation saved");
    });
  }

  return (
    <form
      onSubmit={(event) => {
        void form.handleSubmit(onSubmit)(event);
      }}
      className="space-y-5"
    >
      <FieldGroup className="sm:grid sm:grid-cols-3 sm:gap-4">
        <Field data-invalid={!!form.formState.errors.needsPercent}>
          <FieldLabel htmlFor="needs-percent">Needs %</FieldLabel>
          <Input
            id="needs-percent"
            type="number"
            min={0}
            max={100}
            inputMode="numeric"
            className="min-h-11 tabular-nums"
            aria-invalid={!!form.formState.errors.needsPercent}
            {...form.register("needsPercent", { valueAsNumber: true })}
          />
          <FieldError errors={[form.formState.errors.needsPercent]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.wantsPercent}>
          <FieldLabel htmlFor="wants-percent">Wants %</FieldLabel>
          <Input
            id="wants-percent"
            type="number"
            min={0}
            max={100}
            inputMode="numeric"
            className="min-h-11 tabular-nums"
            aria-invalid={!!form.formState.errors.wantsPercent}
            {...form.register("wantsPercent", { valueAsNumber: true })}
          />
          <FieldError errors={[form.formState.errors.wantsPercent]} />
        </Field>

        <Field data-invalid={!!form.formState.errors.savingsPercent}>
          <FieldLabel htmlFor="savings-percent">Savings %</FieldLabel>
          <Input
            id="savings-percent"
            type="number"
            min={0}
            max={100}
            inputMode="numeric"
            className="min-h-11 tabular-nums"
            aria-invalid={!!form.formState.errors.savingsPercent}
            {...form.register("savingsPercent", { valueAsNumber: true })}
          />
          <FieldError errors={[form.formState.errors.savingsPercent]} />
        </Field>
      </FieldGroup>

      <FieldDescription
        className={cn(
          "text-sm",
          total === 100 ? "text-muted-foreground" : "text-destructive"
        )}
      >
        Total: {total}%{total === 100 ? "" : " — must equal 100%"}
      </FieldDescription>

      <Button type="submit" disabled={pending || total !== 100}>
        {pending ? "Saving…" : "Save percentages"}
      </Button>
    </form>
  );
}
