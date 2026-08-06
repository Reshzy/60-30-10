import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { MonthNav } from "@/components/dashboard/month-nav";
import { TransactionList } from "@/components/history/transaction-list";
import { FigLabel, RecordStrip } from "@/components/v1/marginalia";
import { formatMonthLabel, normalizeMonthParam } from "@/lib/date";
import { getHistory } from "@/lib/queries";

export const metadata = {
  title: "History",
};

type HistoryPageProps = {
  searchParams: Promise<{ month?: string }>;
};

export default async function HistoryPage({ searchParams }: HistoryPageProps) {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/history");

  const params = await searchParams;
  const month = normalizeMonthParam(params.month);
  const rows = await getHistory(userId, { month });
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <FigLabel
            figure="04"
            title="Transaction Ledger"
            meta={`${items.length} rows`}
          />
          <MonthNav month={month} basePath="/history" />
        </div>
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          History
        </h1>
        <p className="text-sm text-muted-foreground">
          Income and expenses for {formatMonthLabel(month)}. Amounts follow your
          selected currency.
        </p>
        <RecordStrip
          items={[
            formatMonthLabel(month),
            "Income + expenses",
            "Live currency",
          ]}
        />
      </div>

      <div className="[&_ul]:rounded-none [&_ul]:shadow-none [&_p.rounded-xl]:rounded-none">
        <TransactionList
          items={items}
          emptyMessage={`No transactions in ${formatMonthLabel(month)}.`}
        />
      </div>
    </div>
  );
}
