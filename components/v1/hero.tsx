"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import { FilmRuler, MetaChip } from "@/components/v1/marginalia";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Hero() {
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = metaRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-v1-meta]"), {
        opacity: 0,
        y: 8,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="space-y-5 pb-2 sm:space-y-6">
          <p className="font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
            Survey No. 001 · Allocation Series A
          </p>
          <h1
            className="font-display max-w-[14ch] font-semibold text-balance"
            style={{
              fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
              lineHeight: 1.05,
              letterSpacing: "-0.045em",
            }}
          >
            Split income the way a ledger keeps accounts.
          </h1>
          <p className="max-w-[36ch] text-base leading-relaxed text-muted-foreground text-pretty">
            Needs, Wants, and Savings — tracked against each bucket with the
            calm precision of a financial report.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Link
              href="/sign-up?redirect_url=%2Fv1%2Fdashboard"
              className={cn(
                buttonVariants({ size: "default" }),
                "min-h-11 rounded-[2px] px-4 font-mono text-[10px] tracking-[0.12em] uppercase"
              )}
            >
              Start Tracking
            </Link>
            <a
              href="#calculator"
              className={cn(
                buttonVariants({ variant: "outline", size: "default" }),
                "min-h-11 rounded-[2px] px-4 font-mono text-[10px] tracking-[0.12em] uppercase"
              )}
            >
              Try the calculator
            </a>
          </div>

          <div ref={metaRef} className="flex flex-wrap gap-2 pt-1">
            <MetaChip data-v1-meta label="Default split" value="60 / 30 / 10" />
            <MetaChip data-v1-meta label="Mode" value="Preview · Print-Tech" />
            <MetaChip data-v1-meta label="Record" value="BUD-2026-001" />
          </div>
        </div>

        {/* Reserved hero slot — replace background with contour artwork later */}
        <div className="relative justify-self-stretch lg:justify-self-end">
          <div
            className="v1-contour-placeholder aspect-[4/5] w-full max-w-md border border-border lg:max-w-none"
            role="img"
            aria-label="Placeholder for topographic contour illustration"
          />
          <p className="pointer-events-none absolute right-3 bottom-3 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            <span className="text-primary" aria-hidden>
              ×
            </span>{" "}
            Plate 01 — Stand-in — 4:5
          </p>
        </div>
      </div>

      <FilmRuler className="mt-10" />
    </section>
  );
}
