-- TechPro test build — Supabase migration (run once, in the Supabase
-- SQL Editor, on the "Techpro" project, BEFORE the test-mode test).
-- Adds the one-time guide purchase columns the webhook writes.
-- is_premium_subscriber stays in the table, unused in this test.
-- Access rule: guide content (Chapters 2–6) is unlocked if has_guide = true.
ALTER TABLE user_access
  ADD COLUMN IF NOT EXISTS has_guide BOOLEAN DEFAULT false,
  ADD COLUMN IF NOT EXISTS guide_purchased_at TIMESTAMPTZ;
