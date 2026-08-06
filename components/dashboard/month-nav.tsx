import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import Link from "next/link";

import { formatMonthLabel, isCurrentMonth, shiftMonth } from "@/lib/date";
import { cn } from "@/lib/utils";

export function MonthNav({
  month,
  basePath = "/dashboard",
}: {
  month: string;
  basePath?: string;
}) {
  const prevMonth = shiftMonth(month, -1);
  const nextMonth = shiftMonth(month, 1);
  const atCurrentMonth = isCurrentMonth(month);

  const arrowClass =
    "inline-flex size-8 shrink-0 items-center justify-center rounded-[2px] border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

  return (
    <div className="flex items-center gap-1">
      <Link
        href={`${basePath}?month=${prevMonth}`}
        aria-label="Previous month"
        className={arrowClass}
      >
        <ChevronLeftIcon className="size-4" />
      </Link>
      <span className="min-w-[13ch] px-1 text-center font-mono text-[10px] tracking-[0.12em] text-foreground uppercase">
        {formatMonthLabel(month)}
      </span>
      {atCurrentMonth ? (
        <span aria-hidden className={cn(arrowClass, "opacity-30")}>
          <ChevronRightIcon className="size-4" />
        </span>
      ) : (
        <Link
          href={`${basePath}?month=${nextMonth}`}
          aria-label="Next month"
          className={arrowClass}
        >
          <ChevronRightIcon className="size-4" />
        </Link>
      )}
      {!atCurrentMonth ? (
        <Link
          href={basePath}
          className="ml-1 font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase underline-offset-4 hover:text-foreground hover:underline"
        >
          Today
        </Link>
      ) : null}
    </div>
  );
}
