"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

export function StaggerCards({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const cards = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={cn(className)}>
      {children}
    </div>
  );
}
