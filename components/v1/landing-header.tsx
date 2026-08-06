import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pageLinks = [
  { href: "#explain", label: "Method" },
  { href: "#calculator", label: "Calculator" },
  { href: "#converter", label: "Converter" },
  { href: "#footer", label: "Colophon" },
] as const;

export async function LandingHeader() {
  const { userId } = await auth();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="font-display text-lg font-semibold tracking-[-0.04em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            60-30-10
          </Link>

          <nav
            aria-label="On this page"
            className="hidden items-center gap-6 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase sm:flex"
          >
            {pageLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-none focus-visible:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {userId ? (
              <Link
                href="/dashboard"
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
                  href="/sign-in?redirect_url=%2Fdashboard"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "min-h-9 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
                  )}
                >
                  Sign in
                </Link>
                <Link
                  href="/sign-up?redirect_url=%2Fdashboard"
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

        <nav
          aria-label="On this page"
          className="-mx-1 flex gap-1 overflow-x-auto pb-0.5 sm:hidden"
        >
          {pageLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center rounded-[2px] px-3 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase transition-colors hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
