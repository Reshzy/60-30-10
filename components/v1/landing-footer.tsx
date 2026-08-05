import { auth } from "@clerk/nextjs/server";
import Link from "next/link";

import { FilmRuler } from "@/components/v1/marginalia";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export async function LandingFooter() {
  const { userId } = await auth();
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="mx-auto w-full max-w-6xl scroll-mt-8 px-4 pb-12 sm:px-6">
      <FilmRuler className="mb-6" />

      <div className="flex flex-col gap-6 border-t border-border pt-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold tracking-[-0.04em]">
              60-30-10
            </p>
            <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
              Print-Tech Preview · v1 · {year}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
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
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "min-h-9 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
              )}
            >
              Classic UI
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          <p>Print-Tech · V1 · End of Sheet</p>
          <p>Needs · Wants · Savings</p>
        </div>
      </div>
    </footer>
  );
}
