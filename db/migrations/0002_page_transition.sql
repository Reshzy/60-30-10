ALTER TABLE "settings" ADD COLUMN IF NOT EXISTS "page_transition" text DEFAULT 'fade' NOT NULL;
