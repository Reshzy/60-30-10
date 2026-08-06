"use client";

import { CurrencySwitcher } from "@/components/forms/currency-switcher";

export function CurrencySettingsForm({
  defaultCurrency: _defaultCurrency,
}: {
  defaultCurrency: string;
}) {
  return (
    <div className="space-y-2">
      <CurrencySwitcher id="preferred-currency" variant="settings" />
      <p className="text-sm text-muted-foreground">
        Amounts are entered and shown in your preferred currency. They are
        stored in USD and converted using exchange rates that refresh hourly.
      </p>
    </div>
  );
}
