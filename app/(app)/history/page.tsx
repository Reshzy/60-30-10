import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { MonthNav } from "@/components/dashboard/month-nav";
import { TransactionList } from "@/components/history/transaction-list";
import { OperatePageHeader } from "@/components/v1/operate-page-header";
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
    <div className="mx-auto max-w-3xl space-y-8">
      <OperatePageHeader
        figure="04"
        figTitle="Transaction Ledger"
        figMeta={`${items.length} rows`}
        title="History"
        description={`Income and expenses for ${formatMonthLabel(month)}. Amounts follow your selected currency.`}
        actions={<MonthNav month={month} basePath="/history" />}
      />

      <TransactionList
        items={items}
        emptyMessage={`No transactions in ${formatMonthLabel(month)}.`}
      />
    </div>
  );
}
