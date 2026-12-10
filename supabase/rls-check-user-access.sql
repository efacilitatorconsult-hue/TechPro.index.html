-- TechPro test build — RLS check for user_access (READ-ONLY checks).
-- Run these SELECTs in the Supabase SQL Editor on the "Techpro" project
-- BEFORE the test-mode test. Do NOT run any CREATE POLICY / ALTER TABLE
-- in this file without Jim's approval — these queries only report what
-- is already configured, so the Preview test can be planned honestly.
--
-- Expected for the build to work:
--  1. RLS is enabled on user_access.
--  2. A signed-in user can SELECT their own row (user_id = auth.uid()).
--  3. A signed-in user cannot SELECT another user's row.
--  4. The webhook (service-role key) can INSERT/UPSERT rows — service
--     role bypasses RLS, so this is not a policy check, it is a
--     confirmation that the service-role key is the one in Vercel.
-- If check 2 fails, the front-end gating in public/index.html will fail
-- even when a purchase succeeds: checkAccess() gets an error and the
-- guide stays locked. That is a test-blocking failure — stop and fix
-- the policy in Supabase before any Preview deploy, do not work around
-- it by disabling RLS or by granting access in the front end.

-- Is RLS enabled on user_access?
SELECT tablename, rowsecurity FROM pg_tables
WHERE schemaname = 'public' AND tablename = 'user_access';

-- What policies exist on user_access?
SELECT policyname, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'user_access';

-- Do the guide columns exist (after migration-add-has-guide.sql)?
SELECT column_name, data_type, column_default
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'user_access'
ORDER BY ordinal_position;

-- Does stripe_webhook_events exist, and do its columns match the
-- webhook's insert (event_id, event_type, payload)? The webhook logs
-- best-effort, so a mismatch will not block granting access, but it
-- must be recorded before the test.
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_schema = 'public' AND table_name = 'stripe_webhook_events'
ORDER BY ordinal_position;
