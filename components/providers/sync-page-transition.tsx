"use client";

import { useEffect } from "react";

import { usePageTransition } from "@/components/providers/page-transition-provider";
import {
  isPageTransitionId,
  type PageTransitionId,
} from "@/lib/page-transitions";

/**
 * Syncs the signed-in user's saved page transition into context when the
 * server preference changes (e.g. after revalidation).
 */
export function SyncPageTransition({ transition }: { transition: string }) {
  const { transition: current, setTransition } = usePageTransition();

  useEffect(() => {
    if (!isPageTransitionId(transition)) return;
    if (transition !== current) {
      setTransition(transition as PageTransitionId);
    }
    // Only re-sync when the server-provided preference changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transition]);

  return null;
}
