"use client";

import { useEffect } from "react";

import { useCurrency } from "@/components/providers/currency-provider";

/**
 * Applies a signed-in user's saved display currency to the shared
 * CurrencyProvider on mount / when it changes server-side (e.g. after
 * revalidation). Renders nothing.
 */
export function SyncCurrency({ currency }: { currency: string }) {
  const { currency: current, setCurrency } = useCurrency();

  useEffect(() => {
    if (currency !== current) {
      setCurrency(currency);
    }
    // Only re-sync when the server-provided preference changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  return null;
}
