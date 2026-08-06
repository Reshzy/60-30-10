"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type AnimatedProgressProps = {
  value: number;
  className?: string;
  barClassName?: string;
  "aria-label"?: string;
};

export function AnimatedProgress({
  value,
  className,
  barClassName,
  "aria-label": ariaLabel,
}: AnimatedProgressProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const clamped = Math.min(100, Math.max(0, value));

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;

    const tween = gsap.to(el, {
      width: `${clamped}%`,
      duration: 0.9,
      ease: "power2.out",
    });

    return () => {
      tween.kill();
    };
  }, [clamped]);

  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-muted",
        className
      )}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        ref={barRef}
        className={cn("h-full w-0 rounded-full bg-primary", barClassName)}
      />
    </div>
  );
}
