ALTER TABLE "expenses" ADD COLUMN "date" date DEFAULT now() NOT NULL;--> statement-breakpoint
ALTER TABLE "incomes" ADD COLUMN "date" date DEFAULT now() NOT NULL;