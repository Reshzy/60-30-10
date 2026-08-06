import { z } from "zod";

import { SUPPORTED_CURRENCY_CODES } from "@/lib/currency";

export const expenseCategories = ["needs", "wants", "savings"] as const;

const dateStringSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date");

export const incomeSchema = z.object({
  amount: z
    .number({ error: "Amount is required" })
    .positive("Amount must be greater than 0")
    .max(1_000_000_000, "Amount is too large"),
  source: z
    .string()
    .trim()
    .max(120, "Source is too long")
    .optional()
    .or(z.literal("")),
  date: dateStringSchema,
});

export const expenseSchema = z.object({
  amount: z
    .number({ error: "Amount is required" })
    .positive("Amount must be greater than 0")
    .max(1_000_000_000, "Amount is too large"),
  category: z.enum(expenseCategories, {
    error: "Select a category",
  }),
  description: z
    .string()
    .trim()
    .min(1, "Description is required")
    .max(200, "Description is too long"),
  date: dateStringSchema,
});

export const settingsSchema = z
  .object({
    needsPercent: z
      .number({ error: "Needs percent is required" })
      .int("Must be a whole number")
      .min(0, "Min 0")
      .max(100, "Max 100"),
    wantsPercent: z
      .number({ error: "Wants percent is required" })
      .int("Must be a whole number")
      .min(0, "Min 0")
      .max(100, "Max 100"),
    savingsPercent: z
      .number({ error: "Savings percent is required" })
      .int("Must be a whole number")
      .min(0, "Min 0")
      .max(100, "Max 100"),
  })
  .refine(
    (data) =>
      data.needsPercent + data.wantsPercent + data.savingsPercent === 100,
    {
      message: "Percentages must total exactly 100%",
      path: ["savingsPercent"],
    }
  );

export const currencySchema = z.object({
  currency: z.enum(SUPPORTED_CURRENCY_CODES, {
    error: "Select a currency",
  }),
});

export type IncomeInput = z.infer<typeof incomeSchema>;
export type ExpenseInput = z.infer<typeof expenseSchema>;
export type SettingsInput = z.infer<typeof settingsSchema>;
export type CurrencyInput = z.infer<typeof currencySchema>;
