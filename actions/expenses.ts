"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { expenses } from "@/db/schema";
import { requireUserId } from "@/lib/auth";
import { dollarsToCents } from "@/lib/money";
import { expenseSchema } from "@/lib/validations";

import type { ActionResult } from "./income";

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
    });

    revalidatePath("/dashboard");
    revalidatePath("/expenses");
    revalidatePath("/history");

    return { success: true };
  } catch {
    return { success: false, error: "Could not add expense. Try again." };
  }
}
