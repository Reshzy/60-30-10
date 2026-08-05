import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IncomeForm } from "@/components/forms/income-form";

export const metadata = {
  title: "Income",
};

export default function IncomePage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Add income</h1>
        <p className="text-muted-foreground">
          New income is split automatically using your allocation percentages.
        </p>
      </div>

      <Card className="shadow-soft border-border/70">
        <CardHeader>
          <CardTitle>Income</CardTitle>
          <CardDescription>Amount is required. Source is optional.</CardDescription>
        </CardHeader>
        <CardContent>
          <IncomeForm />
        </CardContent>
      </Card>
    </div>
  );
}
