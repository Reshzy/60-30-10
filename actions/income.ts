"use server";

import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { incomes } from "@/db/schema";
import { requireUserId } from "@/lib/auth";
import { dollarsToCents } from "@/lib/money";
import { incomeSchema } from "@/lib/validations";

export type ActionResult =
  | { success: true }
  | { success: false; error: string };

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
    });

    revalidatePath("/dashboard");
    revalidatePath("/income");
    revalidatePath("/history");

    return { success: true };
  } catch {
    return { success: false, error: "Could not add income. Try again." };
  }
}
