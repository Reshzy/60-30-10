"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import { formatCurrency } from "@/lib/money";
import { cn } from "@/lib/utils";

type CountUpProps = {
  valueCents: number;
  className?: string;
  duration?: number;
};

export function CountUp({
  valueCents,
  className,
  duration = 0.8,
}: CountUpProps) {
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
        el.textContent = formatCurrency(Math.round(state.value));
      },
    });

    previous.current = valueCents;

    return () => {
      tween.kill();
    };
  }, [valueCents, duration]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {formatCurrency(valueCents)}
    </span>
  );
}
