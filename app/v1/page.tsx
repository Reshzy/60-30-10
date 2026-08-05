import { Hero } from "@/components/v1/hero";
import { LandingFooter } from "@/components/v1/landing-footer";
import { LandingHeader } from "@/components/v1/landing-header";
import { V1BudgetCalculator } from "@/components/v1/budget-calculator";
import { FigLabel } from "@/components/v1/marginalia";
import { ScrollRulers } from "@/components/v1/scroll-rulers";

export default function V1LandingPage() {
  return (
    <div className="relative flex min-h-svh flex-col sm:px-6 lg:px-10">
      <ScrollRulers />

      <LandingHeader />

      <main className="flex flex-1 flex-col gap-14 pb-16 pt-4 sm:gap-16 sm:pt-8">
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

      <LandingFooter />
    </div>
  );
}
