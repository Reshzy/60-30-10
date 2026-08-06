import { CurrencyConverter } from "@/components/v1/currency-converter";
import { OperatePageHeader } from "@/components/v1/operate-page-header";

export const metadata = {
  title: "Converter",
};

export default function ConverterPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <OperatePageHeader
        figure="06"
        figTitle="Currency Tool"
        figMeta="Live rates"
        title="Convert currency"
        description="Check an amount between currencies. Your display currency (nav or Settings) still drives the rest of the app."
      />

      <CurrencyConverter
        variant="embedded"
        className="mx-auto max-w-none px-0 sm:px-0"
      />
    </div>
  );
}
