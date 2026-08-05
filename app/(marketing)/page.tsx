import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

import { BudgetCalculator } from "@/components/calculator/budget-calculator";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function LandingPage() {
  const { userId } = await auth();

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-5 sm:px-6">
        <p className="text-lg font-semibold tracking-tight">60-30-10</p>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {userId ? (
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ size: "sm" }))}
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in"
                className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
              >
                Sign in
              </Link>
              <Link
                href="/sign-up"
                className={cn(buttonVariants({ size: "sm" }))}
              >
                Start Tracking
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
        <section className="max-w-2xl space-y-4">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            60-30-10
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground text-pretty">
            Split income into Needs, Wants, and Savings. Track spending against
            each bucket with a calm, minimal dashboard.
          </p>
        </section>

        <BudgetCalculator />
      </main>
    </div>
  );
}
