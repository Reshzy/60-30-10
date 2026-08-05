import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { V1AppNav } from "@/components/v1/app-nav";
import { ensureUserSettings } from "@/lib/queries";

export default async function V1AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in?redirect_url=/v1/dashboard");
  }

  await ensureUserSettings(userId);

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <V1AppNav />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
