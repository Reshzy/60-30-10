"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import { settings } from "@/db/schema";
import { requireUserId } from "@/lib/auth";
import { ensureUserSettings } from "@/lib/queries";
import { currencySchema, pageTransitionSchema, settingsSchema } from "@/lib/validations";

import type { ActionResult } from "./income";

export async function updateSettings(input: unknown): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = settingsSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid settings",
      };
    }

    await ensureUserSettings(userId);

    await db
      .update(settings)
      .set({
        needsPercent: parsed.data.needsPercent,
        wantsPercent: parsed.data.wantsPercent,
        savingsPercent: parsed.data.savingsPercent,
        updatedAt: new Date(),
      })
      .where(eq(settings.userId, userId));

    revalidatePath("/dashboard");
    revalidatePath("/settings");
    revalidatePath("/income");
    revalidatePath("/expenses");

    return { success: true };
  } catch {
    return { success: false, error: "Could not save settings. Try again." };
  }
}

export async function updatePreferredCurrency(
  input: unknown
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = currencySchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid currency",
      };
    }

    await ensureUserSettings(userId);

    await db
      .update(settings)
      .set({
        preferredCurrency: parsed.data.currency,
        updatedAt: new Date(),
      })
      .where(eq(settings.userId, userId));

    revalidatePath("/dashboard");
    revalidatePath("/settings");
    revalidatePath("/income");
    revalidatePath("/expenses");
    revalidatePath("/history");
    revalidatePath("/converter");

    return { success: true };
  } catch {
    return { success: false, error: "Could not save currency. Try again." };
  }
}

export async function updatePageTransition(
  input: unknown
): Promise<ActionResult> {
  try {
    const userId = await requireUserId();
    const parsed = pageTransitionSchema.safeParse(input);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message ?? "Invalid page transition",
      };
    }

    await ensureUserSettings(userId);

    await db
      .update(settings)
      .set({
        pageTransition: parsed.data.transition,
        updatedAt: new Date(),
      })
      .where(eq(settings.userId, userId));

    revalidatePath("/dashboard");
    revalidatePath("/settings");
    revalidatePath("/income");
    revalidatePath("/expenses");
    revalidatePath("/history");
    revalidatePath("/converter");

    return { success: true };
  } catch {
    return {
      success: false,
      error: "Could not save page transition. Try again.",
    };
  }
}
