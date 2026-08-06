import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

export function FigLabel({
  figure,
  title,
  meta,
  className,
}: {
  figure: string;
  title: string;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-2 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase",
        className
      )}
    >
      <p>
        <span className="mr-1.5 text-primary" aria-hidden>
          ▸
        </span>
        FIG. {figure} — {title}
      </p>
      {meta ? <p>{meta}</p> : null}
    </div>
  );
}

export function RecordStrip({
  items,
  className,
}: {
  items: ReactNode[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-border py-2 font-mono text-[10px] tracking-[0.1em] text-muted-foreground uppercase",
        className
      )}
    >
      {items.map((item, index) => (
        <span key={index} className="inline-flex items-center gap-4">
          {index > 0 ? (
            <span className="hidden text-border sm:inline" aria-hidden>
              ·
            </span>
          ) : null}
          {item}
        </span>
      ))}
    </div>
  );
}

export function FilmRuler({ ticks = 40, className }: { ticks?: number; className?: string }) {
  return (
    <div className={cn("v1-ruler", className)} aria-hidden>
      {Array.from({ length: ticks }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

export function MetaChip({
  label,
  value,
  className,
  ...props
}: {
  label: string;
  value: string;
  className?: string;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "border border-border bg-card/40 px-3 py-2 font-mono text-[10px] leading-relaxed tracking-[0.08em] uppercase",
        className
      )}
    >
      <p className="text-muted-foreground">
        <span className="mr-1 text-primary" aria-hidden>
          ▸
        </span>
        {label}
      </p>
      <p className="mt-1 text-foreground normal-case tracking-normal">{value}</p>
    </div>
  );
}
