"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { incomes } from "@/db/schema";
import { requireUserId } from "@/lib/auth";
import { getTodayDateString } from "@/lib/date";
import { dollarsToCents } from "@/lib/money";
import { incomeSchema } from "@/lib/validations";

export type ActionResult =
  | { success: true }
  | { success: false; error: string };

function revalidateIncomePaths() {
  revalidatePath("/dashboard");
  revalidatePath("/income");
  revalidatePath("/expenses");
  revalidatePath("/history");
}

export async function createIncome(input: unknown): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = incomeSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid income",
      };
    }

    const source = parsed.data.source?.trim();

    await db.insert(incomes).values({
      userId,
      amount: dollarsToCents(parsed.data.amount),
      source: source ? source : null,
      date: parsed.data.date || getTodayDateString(),
    });

    revalidateIncomePaths();

    return { success: true };
  } catch {
    return { success: false, error: "Could not add income. Try again." };
  }
}

export async function updateIncome(
  id: string,
  input: unknown
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = incomeSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid income",
      };
    }

    const source = parsed.data.source?.trim();

    const [updated] = await db
      .update(incomes)
      .set({
        amount: dollarsToCents(parsed.data.amount),
        source: source ? source : null,
        date: parsed.data.date,
      })
      .where(and(eq(incomes.id, id), eq(incomes.userId, userId)))
      .returning({ id: incomes.id });

    if (!updated) {
      return { success: false, error: "Income entry not found" };
    }

    revalidateIncomePaths();

    return { success: true };
  } catch {
    return { success: false, error: "Could not update income. Try again." };
  }
}

export async function deleteIncome(id: string): Promise<ActionResult> {
  try {
    const userId = await requireUserId();

    const [deleted] = await db
      .delete(incomes)
      .where(and(eq(incomes.id, id), eq(incomes.userId, userId)))
      .returning({ id: incomes.id });

    if (!deleted) {
      return { success: false, error: "Income entry not found" };
    }

    revalidateIncomePaths();

    return { success: true };
  } catch {
    return { success: false, error: "Could not delete income. Try again." };
  }
}
