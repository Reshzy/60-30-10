"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { usePageTransition } from "@/components/providers/page-transition-provider";
import { runPageTransition } from "@/lib/page-transitions";

/**
 * Site-wide GSAP enter animation for authenticated app routes.
 * Re-runs whenever the pathname or selected transition changes.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { transition } = usePageTransition();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return runPageTransition(transition, el);
  }, [pathname, transition]);

  return (
    <div ref={ref} data-page-transition={transition}>
      {children}
    </div>
  );
}
