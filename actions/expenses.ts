"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { expenses } from "@/db/schema";
import { requireUserId } from "@/lib/auth";
import { getTodayDateString } from "@/lib/date";
import { dollarsToCents } from "@/lib/money";
import { expenseSchema } from "@/lib/validations";

import type { ActionResult } from "./income";

function revalidateExpensePaths() {
  revalidatePath("/dashboard");
  revalidatePath("/expenses");
  revalidatePath("/income");
  revalidatePath("/history");
}

export async function createExpense(input: unknown): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = expenseSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid expense",
      };
    }

    await db.insert(expenses).values({
      userId,
      amount: dollarsToCents(parsed.data.amount),
      category: parsed.data.category,
      description: parsed.data.description.trim(),
      date: parsed.data.date || getTodayDateString(),
    });

    revalidateExpensePaths();

    return { success: true };
  } catch {
    return { success: false, error: "Could not add expense. Try again." };
  }
}

export async function updateExpense(
  id: string,
  input: unknown
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = expenseSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid expense",
      };
    }

    const [updated] = await db
      .update(expenses)
      .set({
        amount: dollarsToCents(parsed.data.amount),
        category: parsed.data.category,
        description: parsed.data.description.trim(),
        date: parsed.data.date,
      })
      .where(and(eq(expenses.id, id), eq(expenses.userId, userId)))
      .returning({ id: expenses.id });

    if (!updated) {
      return { success: false, error: "Expense entry not found" };
    }

    revalidateExpensePaths();

    return { success: true };
  } catch {
    return { success: false, error: "Could not update expense. Try again." };
  }
}

export async function deleteExpense(id: string): Promise<ActionResult> {
  try {
    const userId = await requireUserId();

    const [deleted] = await db
      .delete(expenses)
      .where(and(eq(expenses.id, id), eq(expenses.userId, userId)))
      .returning({ id: expenses.id });

    if (!deleted) {
      return { success: false, error: "Expense entry not found" };
    }

    revalidateExpensePaths();

    return { success: true };
  } catch {
    return { success: false, error: "Could not delete expense. Try again." };
  }
}
