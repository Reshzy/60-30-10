import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SettingsBento({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6 lg:gap-4",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SettingsBentoCell({
  title,
  meta,
  children,
  className,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "flex flex-col border border-border bg-card/20",
        className
      )}
    >
      <header className="border-b border-border px-4 py-3 sm:px-5">
        <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
          {title}
          {meta ? (
            <span className="text-muted-foreground/80"> · {meta}</span>
          ) : null}
        </p>
      </header>
      <div className="flex flex-1 flex-col px-4 py-5 sm:px-5">{children}</div>
    </section>
  );
}
