import type { ReactNode } from "react";

import { FigLabel } from "@/components/v1/marginalia";
import { cn } from "@/lib/utils";

type OperatePageHeaderProps = {
  figure: string;
  figTitle: string;
  figMeta?: ReactNode;
  title: string;
  description?: ReactNode;
  /** MonthNav or other trailing controls beside the Fig label. */
  actions?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/**
 * Shared operate-page masthead: Fig label → display title → one support line.
 */
export function OperatePageHeader({
  figure,
  figTitle,
  figMeta,
  title,
  description,
  actions,
  children,
  className,
}: OperatePageHeaderProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FigLabel figure={figure} title={figTitle} meta={figMeta} />
        {actions}
      </div>
      <h1 className="font-display text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
        {title}
      </h1>
      {description ? (
        <p className="max-w-[60ch] text-sm leading-relaxed text-muted-foreground text-pretty">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
}
