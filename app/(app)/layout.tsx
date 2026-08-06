import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { PageTransition } from "@/components/motion/page-transition";
import { PageTransitionProvider } from "@/components/providers/page-transition-provider";
import { SyncCurrency } from "@/components/providers/sync-currency";
import { SyncPageTransition } from "@/components/providers/sync-page-transition";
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
    <PageTransitionProvider initialTransition={userSettings.pageTransition}>
      <div className="flex min-h-svh flex-col bg-background">
        <SyncCurrency currency={userSettings.preferredCurrency} />
        <SyncPageTransition transition={userSettings.pageTransition} />
        <Suspense
          fallback={
            <header className="sticky top-0 z-40 h-[6.75rem] border-b border-border bg-background" />
          }
        >
          <V1AppNav />
        </Suspense>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </PageTransitionProvider>
  );
}
