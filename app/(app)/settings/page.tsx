import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

import { SettingsForm } from "@/components/forms/settings-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getUserSettings } from "@/lib/queries";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const userSettings = await getUserSettings(userId);

  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Customize your Needs / Wants / Savings split. Totals must equal 100%.
        </p>
      </div>

      <Card className="shadow-soft border-border/70">
        <CardHeader>
          <CardTitle>Allocation percentages</CardTitle>
          <CardDescription>
            Changes recalculate your dashboard from existing income and expenses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            defaults={{
              needsPercent: userSettings.needsPercent,
              wantsPercent: userSettings.wantsPercent,
              savingsPercent: userSettings.savingsPercent,
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
