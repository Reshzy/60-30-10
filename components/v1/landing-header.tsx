import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export async function LandingHeader() {
  const { userId } = await auth();

  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
      <Link
        href="/v1"
        className="font-display text-lg font-semibold tracking-[-0.04em] text-foreground"
      >
        60-30-10
      </Link>

      <nav className="hidden items-center gap-6 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase sm:flex">
        <span>Rule</span>
        <span>Split</span>
        <span>Ledger</span>
      </nav>

      <div className="flex items-center gap-2">
        <ThemeToggle />
        {userId ? (
          <Link
            href="/v1/dashboard"
            className={cn(buttonVariants({ size: "sm" }), "rounded-[2px] font-mono text-xs tracking-wide")}
          >
            Dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/sign-in?redirect_url=%2Fv1%2Fdashboard"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "rounded-[2px] font-mono text-xs tracking-wide"
              )}
            >
              Sign in
            </Link>
            <Link
              href="/sign-up?redirect_url=%2Fv1%2Fdashboard"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-[2px] font-mono text-xs tracking-wide"
              )}
            >
              Start Tracking
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
