import type { Metadata } from "next";
import { auth } from "@clerk/nextjs/server";
import { Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import { DEFAULT_CURRENCY, getExchangeRates } from "@/lib/currency";
import { ensureUserSettings } from "@/lib/queries";

import "@/components/v1/v1.css";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "60-30-10",
    template: "%s · 60-30-10",
  },
  description:
    "A minimal personal finance app based on the 60/30/10 budgeting rule.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [{ userId }, initialRates] = await Promise.all([
    auth(),
    getExchangeRates(),
  ]);

  let initialCurrency = DEFAULT_CURRENCY;
  if (userId) {
    const settings = await ensureUserSettings(userId);
    initialCurrency = settings.preferredCurrency;
  }

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body
        data-design="v1"
        className="flex min-h-full flex-col bg-background font-sans text-foreground"
      >
        <AppProviders
          initialRates={initialRates}
          initialCurrency={initialCurrency}
        >
          {children}
        </AppProviders>
      </body>
    </html>
  );
}
