"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import {
  DEFAULT_PAGE_TRANSITION,
  isPageTransitionId,
  type PageTransitionId,
} from "@/lib/page-transitions";

type PageTransitionContextValue = {
  transition: PageTransitionId;
  setTransition: (id: PageTransitionId) => void;
};

const PageTransitionContext =
  createContext<PageTransitionContextValue | null>(null);

export function PageTransitionProvider({
  initialTransition = DEFAULT_PAGE_TRANSITION,
  children,
}: {
  initialTransition?: string;
  children: React.ReactNode;
}) {
  const [transition, setTransitionState] = useState<PageTransitionId>(() =>
    isPageTransitionId(initialTransition)
      ? initialTransition
      : DEFAULT_PAGE_TRANSITION
  );

  const setTransition = useCallback((id: PageTransitionId) => {
    setTransitionState(id);
  }, []);

  const value = useMemo(
    () => ({ transition, setTransition }),
    [transition, setTransition]
  );

  return (
    <PageTransitionContext.Provider value={value}>
      {children}
    </PageTransitionContext.Provider>
  );
}

export function usePageTransition(): PageTransitionContextValue {
  const ctx = useContext(PageTransitionContext);
  if (!ctx) {
    throw new Error(
      "usePageTransition must be used within a PageTransitionProvider"
    );
  }
  return ctx;
}
