import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export async function LandingHeader() {
  const { userId } = await auth();

  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        <Link
          href="/v1"
          className="font-display text-lg font-semibold tracking-[-0.04em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          60-30-10
        </Link>

        <nav
          aria-label="On this page"
          className="hidden items-center gap-6 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase sm:flex"
        >
          <a
            href="#explain"
            className="transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:underline"
          >
            Method
          </a>
          <a
            href="#calculator"
            className="transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:underline"
          >
            Calculator
          </a>
          <a
            href="#footer"
            className="transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:underline"
          >
            Colophon
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {userId ? (
            <Link
              href="/v1/dashboard"
              className={cn(
                buttonVariants({ size: "sm" }),
                "min-h-9 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
              )}
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/sign-in?redirect_url=%2Fv1%2Fdashboard"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "min-h-9 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
                )}
              >
                Sign in
              </Link>
              <Link
                href="/sign-up?redirect_url=%2Fv1%2Fdashboard"
                className={cn(
                  buttonVariants({ size: "sm" }),
                  "min-h-9 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
                )}
              >
                Start Tracking
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
