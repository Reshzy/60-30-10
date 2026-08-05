import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { TransactionList } from "@/components/history/transaction-list";
import { getHistory } from "@/lib/queries";

export const metadata = {
  title: "History",
};

export default async function HistoryPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const rows = await getHistory(userId);
  const items = rows.map((row) => ({
    ...row,
    createdAt: row.createdAt.toISOString(),
  }));

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">History</h1>
        <p className="text-muted-foreground">
          Chronological list of income and expenses.
        </p>
      </div>

      <TransactionList items={items} />
    </div>
  );
}
