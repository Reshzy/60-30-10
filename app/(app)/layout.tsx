import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { SyncCurrency } from "@/components/providers/sync-currency";
import { V1AppNav } from "@/components/v1/app-nav";
import { ensureUserSettings } from "@/lib/queries";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect_url=/dashboard");
  }

  const userSettings = await ensureUserSettings(userId);

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <SyncCurrency currency={userSettings.preferredCurrency} />
      <V1AppNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
