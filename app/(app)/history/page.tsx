import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { TransactionList } from "@/components/history/transaction-list";
import { FigLabel, RecordStrip } from "@/components/v1/marginalia";
import { getHistory } from "@/lib/queries";

export const metadata = {
  title: "History",
};

export default async function HistoryPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/history");

  const rows = await getHistory(userId);
  const items = rows.map((row) => ({
    id: row.id,
    type: row.type,
    amount: row.amount,
    label: row.label,
    category: row.category,
    date: row.date,
    source: row.source,
    description: row.description,
  }));

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <FigLabel
          figure="04"
          title="Transaction Ledger"
          meta={`${items.length} rows`}
        />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          History
        </h1>
        <p className="text-sm text-muted-foreground">
          Chronological list of income and expenses. Amounts follow your
          selected currency.
        </p>
        <RecordStrip
          items={["Chronological", "Income + expenses", "Live currency"]}
        />
      </div>

      <div className="[&_ul]:rounded-none [&_ul]:shadow-none [&_p.rounded-xl]:rounded-none">
        <TransactionList items={items} />
      </div>
    </div>
  );
}
