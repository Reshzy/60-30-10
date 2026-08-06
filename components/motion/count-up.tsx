"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import { useCurrency } from "@/components/providers/currency-provider";
import { cn } from "@/lib/utils";

type CountUpProps = {
  /** Amount in USD cents — the canonical stored unit. Formatted in the site's display currency. */
  valueCents: number;
  className?: string;
  duration?: number;
};

export function CountUp({
  valueCents,
  className,
  duration = 0.8,
}: CountUpProps) {
  const { format } = useCurrency();
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const state = { value: previous.current };

    const tween = gsap.to(state, {
      value: valueCents,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = format(Math.round(state.value));
      },
    });

    previous.current = valueCents;

    return () => {
      tween.kill();
    };
  }, [valueCents, duration, format]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {format(valueCents)}
    </span>
  );
}
