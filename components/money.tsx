"use client";

import { useCurrency } from "@/components/providers/currency-provider";

/**
 * Renders a USD-cent amount formatted in the site's current display currency.
 * Lets Server Components embed live currency-aware text without becoming
 * client components themselves.
 */
export function Money({ cents }: { cents: number }) {
  const { format } = useCurrency();
  return <>{format(cents)}</>;
}
