import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { CurrencySettingsForm } from "@/components/forms/currency-settings-form";
import { PageTransitionSettingsForm } from "@/components/forms/page-transition-settings-form";
import { SettingsForm } from "@/components/forms/settings-form";
import { OperatePageHeader } from "@/components/v1/operate-page-header";
import { getUserSettings } from "@/lib/queries";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/settings");

  const userSettings = await getUserSettings(userId);

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <OperatePageHeader
        figure="05"
        figTitle="Preferences"
        figMeta="Must total 100%"
        title="Settings"
        description="Change your Needs / Wants / Savings split first — then display currency and page motion."
      />

      <div className="border border-border bg-card/20">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Allocation · Must total 100%
          </p>
        </div>
        <div className="px-4 py-5 sm:px-5">
          <SettingsForm
            defaults={{
              needsPercent: userSettings.needsPercent,
              wantsPercent: userSettings.wantsPercent,
              savingsPercent: userSettings.savingsPercent,
            }}
          />
        </div>
      </div>

      <div className="border border-border bg-card/20">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Display currency · Live conversion
          </p>
        </div>
        <div className="px-4 py-5 sm:px-5">
          <CurrencySettingsForm defaultCurrency={userSettings.preferredCurrency} />
        </div>
      </div>

      <div className="border border-border bg-card/20">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Page motion · Optional
          </p>
        </div>
        <div className="px-4 py-5 sm:px-5">
          <PageTransitionSettingsForm />
        </div>
      </div>
    </div>
  );
}
