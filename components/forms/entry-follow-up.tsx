"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EntryFollowUpProps = {
  dashboardHref: string;
  historyHref: string;
};

/** Post-create orientation links — remainings refresh via router.refresh(). */
export function EntryFollowUp({
  dashboardHref,
  historyHref,
}: EntryFollowUpProps) {
  return (
    <div
      role="status"
      className="flex flex-wrap items-center gap-2 border-t border-border pt-4"
    >
      <p className="w-full font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
        Saved · Remainings updated above
      </p>
      <Link
        href={dashboardHref}
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "min-h-10 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
        )}
      >
        Back to dashboard
      </Link>
      <Link
        href={historyHref}
        className={cn(
          buttonVariants({ variant: "ghost", size: "sm" }),
          "min-h-10 rounded-[2px] font-mono text-[10px] tracking-[0.12em] uppercase"
        )}
      >
        View history
      </Link>
    </div>
  );
}
