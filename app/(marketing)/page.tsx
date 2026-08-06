import { Hero } from "@/components/v1/hero";
import { CurrencyConverter } from "@/components/v1/currency-converter";
import { LandingFooter } from "@/components/v1/landing-footer";
import { LandingHeader } from "@/components/v1/landing-header";
import { V1BudgetCalculator } from "@/components/v1/budget-calculator";
import { FigLabel } from "@/components/v1/marginalia";
import { ScrollRulers } from "@/components/v1/scroll-rulers";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-svh flex-col sm:px-6 lg:px-10">
      <a
        href="#main"
        className="sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:h-auto focus:w-auto focus:overflow-visible focus:rounded-[2px] focus:bg-primary focus:px-3 focus:py-2 focus:font-mono focus:text-[10px] focus:tracking-[0.12em] focus:text-primary-foreground focus:uppercase focus:whitespace-nowrap"
      >
        Skip to content
      </a>

      <ScrollRulers />

      <LandingHeader />

      <main
        id="main"
        className="flex flex-1 flex-col gap-12 pb-16 pt-6 sm:gap-16 sm:pt-10"
      >
        <Hero />

        <section
          id="explain"
          className="mx-auto w-full max-w-6xl scroll-mt-8 space-y-4 px-4 sm:px-6"
        >
          <FigLabel figure="01" title="What 60-30-10 Does" meta="Sheet 1 / 2" />
          <p className="max-w-[65ch] text-base leading-relaxed text-muted-foreground text-pretty">
            Assign every dollar a role. Income splits into Needs, Wants, and
            Savings. Spending draws from the right bucket — so the books stay
            clear.
          </p>
        </section>

        <V1BudgetCalculator />

        <CurrencyConverter figure="03" />
      </main>

      <LandingFooter />
    </div>
  );
}
