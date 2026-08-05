import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { AppNav } from "@/components/layout/app-nav";
import { ensureUserSettings } from "@/lib/queries";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  await ensureUserSettings(userId);

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <AppNav />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
