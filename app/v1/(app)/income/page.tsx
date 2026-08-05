import { IncomeForm } from "@/components/forms/income-form";
import { FigLabel } from "@/components/v1/marginalia";

export const metadata = {
  title: "Income",
};

export default function V1IncomePage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="space-y-3">
        <FigLabel figure="02" title="Income Entry" meta="Credit" />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          Add income
        </h1>
        <p className="text-sm text-muted-foreground">
          New income is split automatically using your allocation percentages.
        </p>
      </div>

      <div className="border border-border bg-card/20">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Income · Amount required · Source optional
          </p>
        </div>
        <div className="px-4 py-5 sm:px-5">
          <IncomeForm />
        </div>
      </div>
    </div>
  );
}
