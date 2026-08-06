"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updatePreferredCurrency } from "@/actions/settings";
import { useCurrency } from "@/components/providers/currency-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUPPORTED_CURRENCIES } from "@/lib/currency";
import { cn } from "@/lib/utils";

type CurrencySwitcherProps = {
  /** Compact trigger for the nav bar; full-width for settings. */
  variant?: "nav" | "settings";
  id?: string;
  className?: string;
};

export function CurrencySwitcher({
  variant = "settings",
  id,
  className,
}: CurrencySwitcherProps) {
  const { currency, setCurrency } = useCurrency();
  const [pending, startTransition] = useTransition();
  const isNav = variant === "nav";

  function handleChange(value: string | null) {
    if (!value || value === currency) return;

    const rollback = currency;
    setCurrency(value);

    startTransition(async () => {
      const result = await updatePreferredCurrency({ currency: value });
      if (!result.success) {
        setCurrency(rollback);
        toast.error(result.error);
        return;
      }
      toast.success(`Currency set to ${value}`);
    });
  }

  return (
    <Select
      value={currency}
      onValueChange={handleChange}
      disabled={pending}
    >
      <SelectTrigger
        id={id}
        aria-label="Preferred currency"
        size={isNav ? "sm" : "default"}
        className={cn(
          isNav
            ? "min-h-8 w-auto min-w-[4.75rem] gap-1 rounded-[2px] border-border px-2 font-mono text-[10px] tracking-[0.08em] uppercase"
            : "w-full",
          className
        )}
      >
        <SelectValue placeholder={currency} />
      </SelectTrigger>
      <SelectContent align={isNav ? "end" : "start"}>
        {SUPPORTED_CURRENCIES.map((c) => (
          <SelectItem key={c.code} value={c.code}>
            <span className="mr-1.5 text-muted-foreground">{c.symbol}</span>
            {isNav ? c.code : `${c.code} — ${c.name}`}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
