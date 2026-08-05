import { Hero } from "@/components/v1/hero";
import { LandingHeader } from "@/components/v1/landing-header";
import { V1BudgetCalculator } from "@/components/v1/budget-calculator";
import { FigLabel } from "@/components/v1/marginalia";

export default function V1LandingPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <LandingHeader />

      <main className="flex flex-1 flex-col gap-14 pb-20 pt-4 sm:gap-16 sm:pt-8">
        <Hero />

        <div className="mx-auto w-full max-w-6xl space-y-4 px-4 sm:px-6">
          <FigLabel figure="00" title="What 60-30-10 Does" meta="Sheet 1 / 1" />
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty">
            Assign every dollar a role. Income splits into Needs, Wants, and
            Savings. Spending draws from the right bucket — so the books stay
            clear.
          </p>
        </div>

        <V1BudgetCalculator />
      </main>

      <footer className="mx-auto w-full max-w-6xl border-t border-border px-4 py-6 sm:px-6">
        <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          60-30-10 · Print-Tech Preview · v1
        </p>
      </footer>
    </div>
  );
}
