import {
  date,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const expenseCategoryEnum = pgEnum("expense_category", [
  "needs",
  "wants",
  "savings",
]);

export const incomes = pgTable("incomes", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),
  amount: integer("amount").notNull(),
  source: text("source"),
  date: date("date", { mode: "string" }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const expenses = pgTable("expenses", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull(),
  amount: integer("amount").notNull(),
  category: expenseCategoryEnum("category").notNull(),
  description: text("description").notNull(),
  date: date("date", { mode: "string" }).defaultNow().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const settings = pgTable("settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: text("user_id").notNull().unique(),
  needsPercent: integer("needs_percent").notNull().default(60),
  wantsPercent: integer("wants_percent").notNull().default(30),
  savingsPercent: integer("savings_percent").notNull().default(10),
  preferredCurrency: text("preferred_currency").notNull().default("USD"),
  pageTransition: text("page_transition").notNull().default("fade"),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Income = typeof incomes.$inferSelect;
export type Expense = typeof expenses.$inferSelect;
export type Settings = typeof settings.$inferSelect;
export type ExpenseCategory = (typeof expenseCategoryEnum.enumValues)[number];
