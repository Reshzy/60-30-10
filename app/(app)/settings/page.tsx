import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { CurrencySettingsForm } from "@/components/forms/currency-settings-form";
import { PageTransitionSettingsForm } from "@/components/forms/page-transition-settings-form";
import { SettingsForm } from "@/components/forms/settings-form";
import { FigLabel } from "@/components/v1/marginalia";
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
      <div className="space-y-3">
        <FigLabel
          figure="05"
          title="Allocation Settings"
          meta="Must total 100%"
        />
        <h1 className="font-display text-3xl font-semibold tracking-[-0.04em]">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Customize your Needs / Wants / Savings split. Totals must equal 100%.
        </p>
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
            Page transition · GSAP · 5 styles
          </p>
        </div>
        <div className="px-4 py-5 sm:px-5">
          <PageTransitionSettingsForm />
        </div>
      </div>

      <div className="border border-border bg-card/20">
        <div className="border-b border-border px-4 py-3 sm:px-5">
          <p className="font-mono text-[10px] tracking-[0.12em] text-muted-foreground uppercase">
            Allocation percentages · Recalculates dashboard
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
    </div>
  );
}
