import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { CurrencySettingsForm } from "@/components/forms/currency-settings-form";
import { PageTransitionSettingsForm } from "@/components/forms/page-transition-settings-form";
import { SettingsForm } from "@/components/forms/settings-form";
import { ThemeSettingsForm } from "@/components/forms/theme-settings-form";
import { OperatePageHeader } from "@/components/v1/operate-page-header";
import {
  SettingsBento,
  SettingsBentoCell,
} from "@/components/v1/settings-bento";
import { getUserSettings } from "@/lib/queries";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in?redirect_url=/settings");

  const userSettings = await getUserSettings(userId);

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <OperatePageHeader
        figure="05"
        figTitle="Preferences"
        figMeta="Bento"
        title="Settings"
        description="Tune allocation, theme, currency, and motion. Allocation changes money — everything else is display."
      />

      <SettingsBento>
        <SettingsBentoCell
          title="Allocation"
          meta="Must total 100%"
          className="sm:col-span-2 lg:col-span-4 lg:row-span-2"
        >
          <SettingsForm
            defaults={{
              needsPercent: userSettings.needsPercent,
              wantsPercent: userSettings.wantsPercent,
              savingsPercent: userSettings.savingsPercent,
            }}
          />
        </SettingsBentoCell>

        <SettingsBentoCell
          title="Theme"
          meta="Appearance"
          className="lg:col-span-2"
        >
          <ThemeSettingsForm />
        </SettingsBentoCell>

        <SettingsBentoCell
          title="Currency"
          meta="Live conversion"
          className="lg:col-span-2"
        >
          <CurrencySettingsForm
            defaultCurrency={userSettings.preferredCurrency}
          />
        </SettingsBentoCell>

        <SettingsBentoCell
          title="Page motion"
          meta="Optional"
          className="sm:col-span-2 lg:col-span-6"
        >
          <PageTransitionSettingsForm />
        </SettingsBentoCell>
      </SettingsBento>
    </div>
  );
}
