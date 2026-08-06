"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

import {
  convertUsdCentsTo,
  DEFAULT_CURRENCY,
  formatConvertedCurrency,
  type ExchangeRates,
} from "@/lib/currency";

type CurrencyContextValue = {
  currency: string;
  setCurrency: (code: string) => void;
  rates: Record<string, number>;
  fetchedAt: number;
  error: boolean;
  /** Formats a USD-cent amount in the current display currency. */
  format: (usdCents: number) => string;
  /** Converts a USD-cent amount into the current display currency's major units. */
  convert: (usdCents: number) => number;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

export function CurrencyProvider({
  initialCurrency = DEFAULT_CURRENCY,
  initialRates,
  children,
}: {
  initialCurrency?: string;
  initialRates: ExchangeRates;
  children: React.ReactNode;
}) {
  const [currency, setCurrency] = useState(initialCurrency);
  const [prevInitialCurrency, setPrevInitialCurrency] = useState(initialCurrency);
  const rates = initialRates.rates;

  // Keep client state aligned when the server passes a new preference (SSR + refresh).
  if (initialCurrency !== prevInitialCurrency) {
    setPrevInitialCurrency(initialCurrency);
    setCurrency(initialCurrency);
  }

  const format = useCallback(
    (usdCents: number) => formatConvertedCurrency(usdCents, currency, rates),
    [currency, rates]
  );

  const convert = useCallback(
    (usdCents: number) => convertUsdCentsTo(usdCents, currency, rates),
    [currency, rates]
  );

  const value = useMemo<CurrencyContextValue>(
    () => ({
      currency,
      setCurrency,
      rates,
      fetchedAt: initialRates.fetchedAt,
      error: !!initialRates.error,
      format,
      convert,
    }),
    [currency, rates, initialRates.fetchedAt, initialRates.error, format, convert]
  );

  return (
    <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return ctx;
}
