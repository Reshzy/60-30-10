import { CurrencyConverter } from "@/components/v1/currency-converter";

export const metadata = {
  title: "Currency Converter",
};

export default function ConverterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          Currency Converter
        </h1>
        <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
          Check live exchange rates or convert an amount between currencies.
          Your display currency (set in Settings) is used across the rest of
          the app.
        </p>
      </div>

      <CurrencyConverter figure="06" className="mx-auto max-w-none px-0 sm:px-0" />
    </div>
  );
}
