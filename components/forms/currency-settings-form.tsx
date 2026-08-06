"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { useCurrency } from "@/components/providers/currency-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updatePreferredCurrency } from "@/actions/settings";
import { getCurrencyLabel, SUPPORTED_CURRENCIES } from "@/lib/currency";

export function CurrencySettingsForm({
  defaultCurrency,
}: {
  defaultCurrency: string;
}) {
  const { currency, setCurrency } = useCurrency();
  const [pending, startTransition] = useTransition();
  const [previous, setPrevious] = useState(defaultCurrency);

  function handleChange(value: string | null) {
    if (!value || value === currency) return;

    const rollback = currency;
    setPrevious(rollback);
    setCurrency(value);

    startTransition(async () => {
      const result = await updatePreferredCurrency({ currency: value });
      if (!result.success) {
        setCurrency(rollback);
        toast.error(result.error);
        return;
      }
      toast.success(`Display currency set to ${value}`);
    });
  }

  return (
    <div className="space-y-2">
      <Select
        value={currency}
        onValueChange={handleChange}
        disabled={pending}
      >
        <SelectTrigger id="preferred-currency" className="w-full">
          <SelectValue placeholder={getCurrencyLabel(previous)} />
        </SelectTrigger>
        <SelectContent>
          {SUPPORTED_CURRENCIES.map((c) => (
            <SelectItem key={c.code} value={c.code}>
              <span className="mr-1.5 text-muted-foreground">{c.symbol}</span>
              {c.code} — {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">
        Amounts are stored in USD and converted live for display using
        exchange rates that refresh hourly.
      </p>
    </div>
  );
}
