"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { ThemeProvider } from "next-themes";

import { CurrencyProvider } from "@/components/providers/currency-provider";
import { Toaster } from "@/components/ui/sonner";
import type { ExchangeRates } from "@/lib/currency";

export function AppProviders({
  initialRates,
  children,
}: {
  initialRates: ExchangeRates;
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider afterSignOutUrl="/">
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <CurrencyProvider initialRates={initialRates}>
          {children}
          <Toaster position="top-center" richColors closeButton />
        </CurrencyProvider>
      </ThemeProvider>
    </ClerkProvider>
  );
}
