import Link from "next/link";

import { TransactionList, type HistoryItem } from "@/components/history/transaction-list";
import { FigLabel } from "@/components/v1/marginalia";

export function RecentActivity({
  items,
  viewAllHref = "/history",
}: {
  items: HistoryItem[];
  viewAllHref?: string;
}) {
  return (
    <div className="space-y-3">
      <FigLabel
        figure="01b"
        title="Recent Activity"
        meta={
          <Link
            href={viewAllHref}
            className="underline-offset-4 hover:text-foreground hover:underline"
          >
            View history →
          </Link>
        }
      />
      <TransactionList
        items={items}
        variant="compact"
        emptyMessage="No transactions yet this month."
      />
    </div>
  );
}
