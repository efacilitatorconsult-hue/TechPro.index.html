# TechPro £9.99 — Pre-Deploy / Deploy / Live-Test Checklist

**Status: PREPARATION ONLY. This checklist does not deploy, commit, spend, or buy anything. It is the step-by-step list a developer follows, in order, with Jim's approval at each gate.**
**Build:** `workspace/techpro-test-build/` — one offer, Gaming Hardware Guide £9.99 once, VAT-inclusive. Premium dropped. Test mode only until the live-test step.
**Live site:** https://techpro-index-html.vercel.app/ — Vercel project `techpro-index-html`, team "Jim Ola's projects", repo `efacilitatorconsult-hue/TechPro.index.html`.
**Stripe account:** UseTechPro, acct_1T7sBX629u1snrD5, efacilitatorconsult@gmail.com. Do NOT use "New business" (acct_1URskI276cVLGgIi).

**Rule throughout:** no push, no Production deploy, no live purchase, no spend, and no domain/DNS change without Jim's explicit approval for that specific step, stated in the moment. Preparing a change is not approving it. If any tick-box fails, stop and fix it in test mode — do not proceed to the next phase to "see if live works".

---

## Phase 0 — Before anything is pushed (all must be ticked)

### Decisions (Jim, in writing)
- [x] Refund term confirmed: **30 days** if the buyer has not accessed Chapters 2–6; discretionary after access. (Applied consistently in the build, Chapter 1 and the Stripe product. **Confirmed by Jim 2026-12-10 11:38.** If Jim picks a different window, update all three before pushing.)
- [ ] "Lifetime updates" NOT promised on the site — confirmed. (Checked: no "lifetime" in site copy. The Stripe product still lists it — Jim to decide whether to remove it from the Stripe product, or accept it. Do not change the Stripe product without Jim's say-so.)
- [x] Seller identity decided: **Milestone Educational London Ltd** — confirmed by Jim 2026-12-10 11:38, and **verified in Stripe 2026-12-10 12:52**: Business details show Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, support email support@milestonelondon.com, statement descriptor TECHPROIO. 81 Pettacre Close remains only as Jim's personal address under Management and ownership.
- [ ] Analytics approved: Vercel Analytics (first choice) / Plausible / none yet. Record: ____________________
- [ ] Traffic source for the 100-visitor test agreed, and any paid-traffic cap (default: none, free traffic only). Record: ____________________
- [ ] Support monitor named: who checks support@milestonelondon.com, at least every 2 working days. Record: ____________________

### Content (done 2026-12-10, verify before pushing)
- [x] Chapters 2–6 full text written and wired into `public/index.html` (`#guide-unlocked`, gated behind `has_guide`). Word counts after the 2026-12-10 proofread: Ch 2: 3,110; Ch 3: 2,421; Ch 4: 2,264; Ch 5: 2,560; Ch 6: 1,829; total 12,184 words. Chapter 1: 1,831 words. **Jim's final approval of the text is still needed before any live sale.**
- [ ] Chapter 1 closing line says 30-day money-back guarantee (in `workspace/techpro-chapter-1.md` and in the build's copy of Chapter 1).
- [ ] Table of Contents is Chapters 1–6 only. No "8 sections of guide content" claim anywhere in the build.
- [ ] Chapter 2 dated December 2026, no specific prices, price-check line present.
- [ ] Terms, Privacy, Refunds, Contact pages load in the build, with Milestone Educational London Ltd, Company No. 10967094, International House, 36-38 Cornhill, London EC3V 3NG, support@milestonelondon.com, VAT-inclusive pricing.
- [ ] Privacy page matches the analytics decision (currently says "this site does not use analytics cookies" — update it if analytics is turned on).
- [ ] Success page tells a locked-out buyer to sign out and back in, or email support@milestonelondon.com.

### Stripe (Jim, in the Stripe Dashboard — Muse cannot do this part)
- [ ] "Paused" status clarified: what exactly is paused on the UseTechPro account status page (pasted 2026-12-10 11:06, still unexplained). Record what it is: ____________________
- [ ] Dashboard mode toggle confirms **Live** (not Test / Sandbox) for the live products.
- [ ] Phone verification: Verified (confirmed 2026-12-10).
- [x] **Tide / ClearBank GBP payout bank ••••2525 / 04-06-05 is now the GBP Default for the payments balance (confirmed 2026-12-10 13:23). The personal Halifax ••••1942 has been removed from payouts.** Treasury lists the same ClearBank account three times (duplicates from repeated Add attempts) — tidy-up optional, do not remove without Jim's go-ahead.
- [ ] No active verification tasks in Stripe.
- [ ] Tax / VAT position recorded. Record: ____________________

### Supabase (Jim / developer, in the Supabase Dashboard — not in this folder)
- [ ] "Techpro" project health checked — why was it Unhealthy on 2026-12-10, and has it recovered? Record: ____________________
- [ ] Migration run in the SQL Editor: `supabase/migration-add-has-guide.sql` — `has_guide BOOLEAN DEFAULT false` and `guide_purchased_at TIMESTAMPTZ` exist on `user_access`. Confirm with: `SELECT column_name FROM information_schema.columns WHERE table_name = 'user_access';`
- [ ] Row Level Security on `user_access` checked: run the read-only queries in `supabase/rls-check-user-access.sql` (RLS enabled? policies? guide columns present? `stripe_webhook_events` columns match the webhook insert?). A signed-in user must be able to read their own row, and cannot read another user's row. (If RLS blocks the front-end read, gating fails even when the purchase succeeds.)
- [ ] Email verification works: a test sign-up email arrives and the confirmation link works.

---

## Phase 1 — Push to GitHub and Preview deploy (TEST keys only)

- [ ] Jim approves the diff before the push. Reviewer: ____________________ Date: __________
- [ ] GitHub sign-in completed by Jim (repo owner `efacilitatorconsult-hue` — passkey or Continue with Google + two-factor; password sign-in does not work for that account). The GitHub connector is not connected — do not assume a push can happen unattended.
- [ ] Push the contents of `workspace/techpro-test-build/` to `efacilitatorconsult-hue/TechPro.index.html`, main branch. Confirm the old Deno webhook `api/stripe-webhook.ts` is removed / overwritten by the Node `api/stripe-webhook.js` — do not leave two webhooks.
- [ ] Vercel creates a **Preview** deployment (not Production). Record the Preview URL: ____________________
- [ ] Vercel Preview env vars set — **TEST values only, names only, never the values in chat or in the repo:**
  - `STRIPE_SECRET_KEY` = test secret key (`sk_test_…`)
  - `STRIPE_WEBHOOK_SECRET` = test webhook secret for the test endpoint (see below)
  - `SUPABASE_URL` = test project URL
  - `SUPABASE_ANON_KEY` = test anon key
  - `SUPABASE_SERVICE_ROLE_KEY` = test service-role key (server-side only — never in front-end code)
  - `SITE_URL` = the Preview deployment URL
  - Confirm: **no `sk_live_` key in Preview.**
- [ ] Front-end config: copy `public/config.example.js` to `public/config.js` with the **test** Supabase URL and anon key. (`config.js` is git-ignored. If it is missing or still has placeholders, the form shows "test setup incomplete" and takes no payment — that is deliberate.)
- [ ] Test webhook endpoint registered in Stripe **test mode** (Dashboard → Developers → Webhooks): endpoint URL `https://<preview>.vercel.app/api/stripe-webhook`, subscribed to `checkout.session.completed` only. Copy the signing secret Stripe returns into `STRIPE_WEBHOOK_SECRET` (Preview). Do not mix live and test secrets.

---

## Phase 2 — Test-mode end-to-end test (no real money)

Run on the Preview deploy. Pay with the Stripe test card **4242 4242 4242 4242**, any future expiry, any CVC, any postcode. **Never use a real card in test mode.** Record evidence (screenshots / IDs) at each step.

- [ ] Landing page: hero says £9.99 once, no Premium card, Chapter 1 readable free, Chapters 2–6 locked for a signed-out visitor.
- [ ] Chapters 2–6 full text renders and reads well on a phone (not just on desktop).
- [ ] Register with a test email + password (min 8 characters). Email verification arrives and works.
- [ ] Click "Pay £9.99 — Secure Checkout". Stripe Checkout shows **£9.99, one-time** — not £29.00, not a subscription, no trial.
- [ ] Pay with the test card. Stripe **test** Dashboard shows the payment (£9.99, succeeded, mode `payment`).
- [ ] Webhook: Stripe test → Webhooks → Event deliveries shows `checkout.session.completed` delivered, 200, granted. Vercel function logs confirm. (If verification fails, see the raw-body note in the README — do **not** disable signature verification.)
- [ ] Supabase `user_access` for the test user shows `has_guide = true`, `guide_purchased_at` set, `is_premium_subscriber` still false.
- [ ] Test user sees Chapters 2–6 unlocked (full text, not summaries); a signed-out visitor still sees them locked.
- [ ] No fake "purchase is complete" alert appears anywhere. Success page wording is accurate.
- [ ] Terms, Privacy, Refunds, Contact pages load, with the correct company details and the 30-day refund term.
- [ ] Failed-payment test: pay with test card **4000 0000 0000 0002** (declined). A plain error shows on the form, the guide does **not** unlock, and the form is **not** cleared.
- [ ] Manual-unlock runbook test (optional but recommended): grant `has_guide` by hand in Supabase for a test user using the runbook in the README, confirm they can then read Chapters 2–6, then remove the test grant.
- [ ] Test evidence reviewed by Jim. Reviewer: ____________________ Date: __________

**If any box fails, stop and fix it in test mode. Do not proceed to Production to "see if live works".**

---

## Phase 3 — Production deploy (separate approval)

- [ ] **Jim says "go ahead to deploy"** — in the moment, after reviewing the Preview. Deploy approval is **not** live-purchase approval. Record the exact words / date: ____________________
- [ ] Promote the tested Preview deployment to Production in Vercel (or deploy main to Production). Production URL: https://techpro-index-html.vercel.app/
- [ ] Vercel **Production** env vars set — **LIVE values, names only, never the values in chat or in the repo:**
  - `STRIPE_SECRET_KEY` = live secret key (`sk_live_…`)
  - `STRIPE_WEBHOOK_SECRET` = live webhook secret for the live endpoint (see below)
  - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` = live project values
  - `SITE_URL` = https://techpro-index-html.vercel.app/
  - Confirm: live secret and live webhook secret are **not** the test ones, and no `sk_test_` key is in Production.
- [ ] Live webhook endpoint registered in Stripe **live mode**: endpoint URL `https://techpro-index-html.vercel.app/api/stripe-webhook`, subscribed to `checkout.session.completed` only. Copy the signing secret into `STRIPE_WEBHOOK_SECRET` (Production).
- [ ] Front-end `config.js` updated with the **live** Supabase URL and anon key for Production (or the Production deployment's own config — confirm which one the deployed site actually reads).
- [ ] Analytics turned on **only if Jim approved it** in Phase 0, and the Privacy page updated to match. If not approved, confirm no tracking code is on the live pages.
- [ ] Smoke-check Production (no purchase yet): landing page loads, Chapter 1 free, Chapters 2–6 locked for a signed-out visitor, Terms/Privacy/Refunds/Contact load, purchase form shows, no console errors that block the form.

---

## Phase 4 — Live test purchase (one, refundable — separate approval)

**Preconditions — all must be true, or do not start:**
- [ ] Phase 2 test passed with evidence Jim has seen.
- [ ] Phase 3 Production deploy done and smoke-checked.
- [ ] Stripe "Paused" clarified and Live mode confirmed (Phase 0).
- [ ] **Jim says "go ahead with the live £9.99 test purchase"** — in the moment. Record the exact words / date: ____________________

**The purchase:**
- [ ] Buyer uses a **real card Jim controls** (so the refund is straightforward). Do not use a customer's card.
- [ ] Buy the guide on the live site: £9.99, one-time.
- [ ] Stripe **live** Dashboard shows the payment: £9.99, one-time, succeeded, customer email correct. Payment ID: ____________________
- [ ] Webhook: Stripe live → Webhooks → Event deliveries shows `checkout.session.completed` delivered, 200, granted.
- [ ] Supabase `user_access` for the buyer shows `has_guide = true`, `guide_purchased_at` set.
- [ ] Buyer can open Chapters 2–6 (full text); a signed-out visitor cannot.
- [ ] Stripe balance shows £9.99 gross (≈ £9.64 net after 1.5% + 20p) and the payout is scheduled to the **Tide / ClearBank ••••2525** account (NOT Halifax — Halifax was removed from payouts on 2026-12-10).
- [ ] **Refund the test purchase in Stripe** once the flow is proven, unless Jim explicitly says to keep it as the first real sale. Refund ID / date: ____________________
- [ ] Test note recorded: payment ID, webhook delivery, Supabase row, refund (if any) — all in one place Jim has seen.

**If the live purchase fails at any step:** stop. Do not retry with a second live card until the failure is understood in test mode. A buyer who pays and gets nothing is the worst outcome this plan is designed to avoid.

---

## Phase 5 — 100 targeted visitors, measure, decide

- [ ] Traffic source is the one Jim approved in Phase 0 (free, targeted first). Share Chapter 1 free as the hook. Do **not** count Jim's own visits, friends, or bots toward the 100.
- [ ] Analytics is recording (if approved): landing-page visitors → "Get the Guide" clicks → Stripe Checkout starts → completed £9.99 sales → guide unlocked in Supabase (must equal sales).
- [ ] Count, from the day the live site is ready: visitors ____ / 100, Checkout starts ____, sales ____, guide unlocked ____.
- [ ] **Decision, by the pre-agreed rule:**
  - **≥2 sales / 100 targeted visitors → continue.** Next: fix whatever the 98 non-buyers did, drive the next 100 visitors, and only then consider a small capped paid test (Jim approves the cap first).
  - **Exactly 1 sale / 100 → fix and re-test once.** Pick **one** fix (not three at once), re-run with the next 100 visitors, re-decide.
  - **0 sales / 100 → stop.** Park TechPro as a paid product. Do not run a second 100 hoping for a different result, and do not add a paid ads budget. Keep the site live on Hobby at ~£0/mo (or as a free guide), and move the effort to iqapro or to consultancy leads.
- [ ] **Also stop immediately at any phase if:** a live buyer pays and does not get the guide unlocked; Stripe or Supabase fails and cannot be fixed in test mode; or Jim decides the verification / company work is not worth it for a £9.99 guide. A stop is a decision, not a failure.

---

## Rollback

If the Production deploy breaks (checkout fails, gating fails, pages do not load, webhook errors):

1. **Stop driving traffic immediately.** Do not send the 100 visitors to a broken site.
2. In Vercel → Deployments, find the **previous Production deployment** (the live site as it was before this deploy), click it, and choose **Promote to Production**.
3. Smoke-check the rolled-back site: landing page loads, Chapter 1 free, purchase form shows (the old live site's checkout was not wired up — that is the known previous state, not a new failure).
4. Check Stripe and Supabase for any payments taken while the broken deploy was live. If a buyer paid and did not get the guide, use the manual-unlock runbook in the README, or refund them in Stripe — tell Jim which one, before doing it.
5. Record what broke, fix it in the test build, and re-run Phase 2 from the start. Do not re-deploy the same broken code.
6. **Do not delete the previous Production deployment** until the new one has passed the live test purchase (Phase 4).

---

## Env vars — quick reference (names only, never the values)

| Variable | Preview (test) | Production (live) |
|---|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` | `sk_live_…` |
| `STRIPE_WEBHOOK_SECRET` | test endpoint secret | live endpoint secret |
| `SUPABASE_URL` | test project URL | live project URL |
| `SUPABASE_ANON_KEY` | test anon key | live anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | test service-role key | live service-role key |
| `SITE_URL` | Preview deployment URL | https://techpro-index-html.vercel.app/ |

**Never** put a secret key in the repo, in `config.js`, in chat, or in this checklist. Check only that the variable *names* are set in the right Vercel environment. Never mix test and live secrets — a live event signed with a test secret fails verification and the buyer pays but never gets the guide unlocked.
