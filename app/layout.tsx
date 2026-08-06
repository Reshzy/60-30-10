import type { Metadata } from "next";
import { Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";

import { AppProviders } from "@/components/providers/app-providers";
import { getExchangeRates } from "@/lib/currency";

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
  const initialRates = await getExchangeRates();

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
        <AppProviders initialRates={initialRates}>{children}</AppProviders>
      </body>
    </html>
  );
}
