import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ExpenseForm } from "@/components/forms/expense-form";

export const metadata = {
  title: "Expenses",
};

export default function ExpensesPage() {
  return (
    <div className="mx-auto max-w-lg space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">Add expense</h1>
        <p className="text-muted-foreground">
          Choose a category so balances update on your dashboard right away.
        </p>
      </div>

      <Card className="shadow-soft border-border/70">
        <CardHeader>
          <CardTitle>Expense</CardTitle>
          <CardDescription>
            Needs, wants, or savings — pick the bucket this spend belongs to.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ExpenseForm />
        </CardContent>
      </Card>
    </div>
  );
}
