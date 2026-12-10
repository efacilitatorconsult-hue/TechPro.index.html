# TechPro — £9.99 One-Time Test Build (TEST MODE ONLY)

**Status: LOCAL BUILD ONLY. Not deployed, not committed, not pushed to GitHub. No Stripe product created, no live purchase run, no live keys used, no secret values in this folder.**
**Built:** 2026-12-10, from the public repo `efacilitatorconsult-hue/TechPro.index.html` (read-only clone, HEAD at build time) and the specs in `workspace/techpro-optimised-pack.md`, `workspace/techpro-999-test-plan.md`, `workspace/techpro-reprice-draft.md`, and `workspace/techpro-chapter-1.md`.
**Offer:** one product only — Gaming Hardware Guide, **£9.99 once, VAT-inclusive, yours to keep**. Premium £29.99/mo is dropped entirely for this test. No trial, no subscription.

## What changed vs the live repo

| Area | Live repo (before) | This build |
|---|---|---|
| Title / hero | "TechPro Premium \| Boost Your Workflow" / "Scale Your Productivity… modern professionals" | "TechPro Gaming Hardware Guide — £9.99 once" / "Build your gaming PC like a pro — first time, no guesswork" |
| Pillars | 4th pillar "Lifetime Value" | "Keep It Fast" (Maintenance Calendar) — no lifetime promise |
| Table of Contents | 8 items, incl. 7. Premium Access & Customer Welcome, 8. Web Styling Reference (CSS for Bolt) | Chapters 1–6 only, honestly labelled. Items 7–8 are **not** guide chapters and are not presented as guide content. Do not publish "8 sections of guide content" until 7–8 are written as real chapters or removed. |
| Pricing | Free £0/mo + Premium £29.99/mo "Most Popular" | Free (£0, Chapter 1 free) + Guide £9.99 one-time, guide highlighted, "Most Popular" badge moved to the guide. No Premium card anywhere. |
| Purchase form | Guide/Premium option cards, `selectedPlan` never sent, fake alerts "Registration successful! … Processing payment…" / "Welcome to TechPro! Your purchase is complete." | One option only, no option cards, no `selectedPlan`. Fixed button "Pay £9.99 — Secure Checkout". Password minimum 8 characters, stated on the form. No fake completion language anywhere. |
| Front-end checkout | No `fetch()`, no Stripe/Supabase call | Supabase sign-up first, then `fetch POST /api/create-checkout-session` with `{ email, userId, plan: 'guide' }`, then redirect to `data.url` (Stripe Checkout). Errors are shown on the form; the form is not cleared on failure. |
| Checkout API `api/create-checkout-session.js` | Always a subscription: `unit_amount: 2900` (£29.00, not £29.99), `mode: 'subscription'`, `recurring: {interval: 'month'}`, `trial_period_days: 7`, placeholder image `https://techpro.example.com/techpro-logo.png` | One-time only: `unit_amount: 999`, `mode: 'payment'`, inline `price_data` (GBP, "TechPro Gaming Hardware Guide"), no recurring, no trial, no subscription_data, no placeholder image. Any `plan` other than `'guide'` is rejected with 400 — it never falls through to a subscription. |
| Webhook | `api/stripe-webhook.ts`, Deno (`Deno.env`, `Deno.serve`, esm.sh), Premium-only: `checkout.session.completed` → `is_premium_subscriber: true` | **Rewritten in Node as `api/stripe-webhook.js`** (old `.ts` file is not included in this build). On `checkout.session.completed` with `mode === 'payment'` and `metadata.plan === 'one_time'`, upserts `user_access` with `has_guide: true`, `guide_purchased_at`, `stripe_customer_id`, `stripe_session_id`. Any other mode/plan is logged and does **not** grant access. `customer.subscription.deleted` / invoice events are ignored — they must never revoke a one-time guide purchase. `is_premium_subscriber` is never written. |
| Supabase | `user_access` had no one-time column; project "Techpro" reported Unhealthy, 0 users | `supabase/migration-add-has-guide.sql`: adds `has_guide BOOLEAN DEFAULT false` and `guide_purchased_at TIMESTAMPTZ`. Gating in the page: Chapters 2–6 unlock only when the signed-in user's `user_access.has_guide = true`. |
| Gating | None — whole guide visible to everyone | Chapter 1 full text is free, no email. Chapters 2–6 are locked unless `has_guide = true`. |
| Trust / legal | Footer Legal empty; support email placeholder `support@techpro.example.com`; no company details; "24/7 Priority Support" claimed | `public/terms.html`, `privacy.html`, `refunds.html`, `contact.html` — filled with Milestone Educational London Ltd, Company No. 10967094, International House, 36-38 Cornhill, London EC3V 3NG, support@milestonelondon.com, prices VAT-inclusive. No "24/7 support", no productivity-toolkit copy. Footer links to all four pages. |
| Refund term | Optimised pack draft: 14 days if not accessed | **30 days — see flag below.** |
| `vercel.json` | `env` values were literal `"string"` placeholders; functions pointed at the Deno webhook | `env` block removed (values belong in Vercel Project Settings, never in the repo); functions point at `api/stripe-webhook.js`. |
| `package.json` | "TechPro Premium", Premium description | Renamed to the guide test build; same dependencies. |

## ⚠️ FLAG — refund term conflict (Jim must confirm before any live sale)

- The **Stripe product** "Gaming Hardware Guide" lists **"30-day money-back guarantee and dedicated support"** and "lifetime updates" in its marketing features.
- The **optimised pack** (D5) said **14 days if the guide has not been accessed**.
- **This build uses 30 days** everywhere (Refunds page, pricing small print, trust strip, Chapter 1 closing line in the build and in `workspace/techpro-chapter-1.md`, updated 2026-12-10) so the site matches the Stripe product a buyer is actually buying. The condition is the same everywhere: refund within 30 days of purchase if the buyer has not accessed Chapters 2–6; after access, refund is at the seller's discretion. **CONFIRMED by Jim 2026-12-10 11:38 — no longer awaiting confirmation.**
- "Lifetime updates" from the Stripe product is **not** promised anywhere on the site — the Terms say updates to the guide you bought are included at no extra charge, without the word "lifetime". Checked 2026-12-10: no "lifetime" appears in any site copy in this build. The Stripe product itself was NOT changed.
- **Refund term is confirmed.** Jim confirmed 30 days on 2026-12-10 11:38. Do not change the window without updating the site, Chapter 1 and the Stripe product to match.

## ✅ DONE 2026-12-10 — Chapters 2–6 full text written and wired in

Chapters 2–6 are now full, usable chapter text — not summaries. Source files in `chapters/` (word counts after the 2026-12-10 proofread: Ch 2: 3,110; Ch 3: 2,421; Ch 4: 2,264; Ch 5: 2,560; Ch 6: 1,829; total 12,184 words; Chapter 1 is a further 1,831 words):

- **Ch 2 — Hardware Recommendations (1440p–4K):** three tiers (1440p sensible / 1440p high-refresh or entry 4K / maximum 4K), RTX 50-series and RX 9000-series cards, Ryzen X3D / Core Ultra processors, AM5 vs LGA 1851, DDR5, NVMe, PSU wattage and ATX 3.x, case airflow, and a pre-purchase compatibility checklist. Dated December 2026; no specific prices (they go stale) — the chapter says to check current prices from at least two reputable UK retailers before buying. No invented benchmarks.
- **Ch 3 — Breadboarding Method:** full outside-the-case test build, step by step, what to connect and what to leave out, what a successful first boot looks like, what to do if it does not boot, then moving into the case.
- **Ch 4 — Eco-Pro Undervolting:** NVIDIA curve editor (MSI Afterburner, start ~900mV) and AMD Adrenalin offset (start −40mV), baseline first, stability testing (30-minute loop, then real games, then a week of normal use), processor undervolting, fan curves, when to stop. No overclocking.
- **Ch 5 — Q-LED Diagnostic Matrix:** CPU / DRAM / VGA / BOOT light table with ordered checks, no-picture symptom list, boot-loop and crash-under-load checks, the five common first-build cases, BIOS checks, and when a part is faulty and how to return it.
- **Ch 6 — Maintenance Calendar:** monthly (15 min), quarterly (30 min) and yearly (1 hour) cleaning, checks and updates, plus what not to do.

The full text is wired into `public/index.html` inside the `#guide-unlocked` div, behind the existing `has_guide` gating — Chapter 1 stays free for everyone, Chapters 2–6 unlock only when the signed-in user's `user_access.has_guide = true`. The unlocked section no longer says chapters are summaries only. The Table of Contents is Chapters 1–6 only. HTML was checked after wiring (all tags balanced, no placeholder text left).

**Still to check in the Preview test:** that the unlocked chapters actually render and read well on a phone, and that a signed-out visitor still sees only the locked summaries.

## Files in this build

```
techpro-test-build/
  README.md                     — this file
  DEPLOY-CHECKLIST.md           — step-by-step pre-deploy / deploy / live-test checklist
  package.json                  — deps (stripe, @supabase/supabase-js)
  vercel.json                   — functions: create-checkout-session.js, stripe-webhook.js
  .gitignore                    — config.js, .env, node_modules, .vercel
  api/
    create-checkout-session.js  — one-time £9.99 Checkout (test keys via env)
    stripe-webhook.js           — Node webhook, has_guide only
  chapters/
    chapter-2.md … chapter-6.md — full chapter text (source; also wired into index.html)
  public/
    index.html                  — landing page, Chapter 1 free, Chapters 2–6 full text gated, pricing, purchase form
    terms.html  privacy.html  refunds.html  contact.html
    success.html                — post-Stripe page (does NOT claim access is instant; tells buyer to sign out/in or email support if still locked)
    config.example.js           — copy to config.js with TEST Supabase values (git-ignored)
  supabase/
    migration-add-has-guide.sql — ALTER TABLE user_access …
    rls-check-user-access.sql — READ-ONLY checks for RLS on user_access and for the stripe_webhook_events columns (run in the SQL Editor before the Preview test; creates nothing)
```

## How to run a test-mode end-to-end test (no real money)

### 1. Prerequisites (Jim / developer, in the dashboards — not in this folder)
- **Supabase "Techpro" project:** run `supabase/migration-add-has-guide.sql` in the SQL Editor. Check the project is healthy first — it was reported **Unhealthy, 0 users** on 2026-12-10. If it does not recover on use, stop: the webhook would have nowhere to record a purchase.
- **Stripe test mode:** use **test keys only**. In Vercel Project Settings (Preview environment) set:
  - `STRIPE_SECRET_KEY` = the **test** secret key (`sk_test_…`)
  - `STRIPE_WEBHOOK_SECRET` = the **test** webhook secret for the test endpoint (see step 2)
  - `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` = test project values
  - `SITE_URL` = the preview deployment URL
  - Never put a `sk_live_` key in Preview, and never put any key in this repo, in `config.js`, or in chat. Check only that the variable *names* are set.
- **Front end config:** copy `public/config.example.js` to `public/config.js` and fill in the **test** Supabase URL and anon key. `config.js` is git-ignored. If it is missing or still has placeholders, the form shows a clear "test setup incomplete" error and takes no payment — that is deliberate.
- **Webhook endpoint (test mode):** in Stripe Dashboard → Developers → Webhooks (test mode), add an endpoint pointing at the preview deployment's webhook URL, e.g. `https://<preview>.vercel.app/api/stripe-webhook`, subscribed to `checkout.session.completed` only. Copy the signing secret Stripe returns into `STRIPE_WEBHOOK_SECRET` (Preview). Do not mix live and test secrets.

### 2. Run it (locally or on a Vercel Preview deployment — NOT production)
```bash
npm install
vercel dev        # or: deploy to a Vercel Preview (not Production)
```
Then, in the browser:
1. Open the site. Confirm: hero says £9.99 once, no Premium card, Chapter 1 readable free, Chapters 2–6 locked.
2. Register with a test email + password (min 8 characters). Click **Pay £9.99 — Secure Checkout**.
3. On Stripe Checkout (test mode), confirm it shows **£9.99, one-time** — not £29.00, not a subscription, no trial. Pay with the Stripe test card **4242 4242 4242 4242**, any future expiry, any CVC, any postcode. Never use a real card in test mode.
4. After Stripe redirects to `/success.html`, sign in with the same account and open **Your Guide**.
5. Confirm, with evidence at each step (from the test plan §6):
   - [ ] Stripe Checkout showed £9.99, one-time.
   - [ ] Stripe test Dashboard shows the test payment (£9.99, succeeded, mode `payment`).
   - [ ] Webhook received `checkout.session.completed` (Stripe → Webhooks → Event deliveries, or Vercel function logs).
   - [ ] Supabase `user_access` for the test user shows `has_guide = true` and `guide_purchased_at` set (and `is_premium_subscriber` still false).
   - [ ] The test user sees Chapters 2–6 unlocked; a signed-out visitor sees them locked.
   - [ ] No fake "purchase is complete" alert appears anywhere.
   - [ ] Terms, Privacy, Refunds and Contact pages load, with the company details above.
- **If any box fails, stop and fix it in test mode.** Do not proceed to a live purchase to "see if live works".

### 3. Webhook raw-body note
`api/stripe-webhook.js` verifies the Stripe signature against the **raw** request body. If Vercel parses the body to JSON before the function runs, verification fails and the event is rejected (access is not granted). If that happens in testing, configure the function to receive the raw body (e.g. `export const config = { api: { bodyParser: false } }` in a Pages-API setup, or the equivalent raw-body handling for the deployed runtime) and re-test. Do not disable signature verification to work around it.

## Manual unlock runbook — when a buyer paid but the guide is still locked

**Do NOT bypass the webhook or disable signature verification.** This runbook is for support, after a payment is verified, when the webhook failed to grant access (for example, a failed webhook delivery or a Supabase outage). Use it only when all three checks below pass.

1. **Verify the payment in Stripe** (live mode for a live buyer, test mode for a test buyer): find the payment by the buyer's email. It must show £9.99, one-time, status **succeeded**, mode `payment`. If there is no succeeded £9.99 payment for that email, do **not** unlock — tell the buyer the payment did not go through and ask them to try again.
2. **Check the webhook delivery:** Stripe → Developers → Webhooks → Event deliveries, find `checkout.session.completed` for that payment. Note whether it was delivered (200) or failed, and what the Vercel function logs say. Record the failure — it is a bug to fix, not just a one-off.
3. **Find the buyer in Supabase:** "Techpro" project → Table Editor → `auth.users` (find the user by email, copy their `id`), then `user_access` → find the row with that `user_id`. If there is no row, create one; if there is a row, update it:
   ```sql
   -- Run in Supabase SQL Editor, "Techpro" project. Replace the values.
   INSERT INTO user_access (user_id, stripe_customer_id, stripe_session_id, has_guide, guide_purchased_at)
   VALUES ('<user_id from auth.users>', '<stripe_customer_id from Stripe>', '<checkout_session_id>', true, now())
   ON CONFLICT (user_id) DO UPDATE
     SET has_guide = true,
         guide_purchased_at = COALESCE(user_access.guide_purchased_at, now()),
         stripe_customer_id = EXCLUDED.stripe_customer_id,
         stripe_session_id = EXCLUDED.stripe_session_id;
   ```
4. **Tell the buyer to sign out and back in**, then open Your Guide — Chapters 2–6 should now be unlocked. If they are still locked, check the `user_access` row again (wrong `user_id` is the usual cause — the buyer may have bought with a different email than the one they signed in with).
5. **Log it:** date, buyer email, Stripe payment ID, session ID, what failed in the webhook, and that access was granted manually. If manual unlocks happen more than once, stop driving traffic and fix the webhook — manual unlocking does not scale and it hides a broken fulfilment path.

**Refund note:** if the buyer asks for a refund instead (within 30 days, and they have not accessed Chapters 2–6), refund in Stripe from the payment itself — do not refund by bank transfer, and do not grant access and refund the same purchase.

## Analytics — prepared, NOT activated (Jim must approve before any tracking is added)

**No tracking code is in the live pages in this build.** The Privacy page currently says "this site does not use analytics cookies" — if analytics is turned on, that line must be updated first, and the Privacy page must say what tool is used and what it measures.

**Recommendation — first choice: Vercel Analytics.**
- Why: it is built into Vercel, it measures page views without cookies and without a cookie banner for basic page-view tracking, it needs no extra script tag on the pages (it is enabled in the Vercel dashboard for the project), and it does not send data to an advertising network.
- What it measures out of the box: page views per page, visitors, referrers, top pages, geography (country level). That covers the top of the funnel (landing-page visitors).
- What it does **not** measure out of the box: button clicks ("Get the Guide"), Stripe Checkout starts, completed sales, or guide unlocks. Those come from Stripe (Checkout sessions created, payments succeeded) and Supabase (`user_access.has_guide = true` rows) — see the funnel below. Do not claim Vercel Analytics alone measures the whole funnel.
- **How to turn it on (only after Jim approves):** 1) In Vercel, install the `@vercel/analytics` package (`npm install @vercel/analytics`) and add the `<Analytics />` component — for this static site that means adding the script snippet Vercel provides to `public/index.html` just before `</body>` — or enable Web Analytics in the Vercel dashboard for the project if the no-code option is available for this project type. 2) Deploy to Preview, confirm page views appear in Vercel → Analytics. 3) Update `public/privacy.html` to say Vercel Analytics is used for page-view measurement, with no cookies for that purpose. 4) Re-test the full purchase flow — analytics must not break checkout or gating.

**Alternative: Plausible Analytics** (plausible.io) — privacy-friendly, no cookies, lightweight script (`<script defer data-domain="techpro-index-html.vercel.app" src="https://plausible.io/js/script.js"></script>` — check the current Plausible snippet at the time of install, do not copy it from memory). It needs a Plausible account (paid after the trial) and the same Privacy-page update. Choose Plausible only if Jim wants analytics that is independent of Vercel.

**Do NOT add Google Analytics.** It needs a cookie banner, a Privacy update, and a data-processing basis that has not been agreed — it is out of scope for this test.

**Funnel to measure (from three sources — no single tool covers it):**
| Step | Source | What to count |
|---|---|---|
| Landing-page visitors | Vercel Analytics (or Plausible) | Unique visitors to `/` |
| "Get the Guide" clicks | Vercel Analytics custom event, or click tracking added with the analytics install — record which one was used | Clicks on "Get the Guide — £9.99" / "Buy the Guide — £9.99" |
| Stripe Checkout starts | Stripe Dashboard → Payments → Checkout sessions created (test or live, matching the environment) | Sessions created |
| Completed £9.99 sales | Stripe Dashboard → Payments (succeeded, £9.99, mode `payment`) | Sales |
| Guide unlocked | Supabase `user_access` rows with `has_guide = true` | Must equal sales — any gap is a fulfilment failure, not a marketing problem |

## What this build does NOT do

- Does **not** deploy, commit, or push anything. It lives only in `workspace/techpro-test-build/`.
- Does **not** create Stripe products or prices. It uses inline `price_data` (£9.99), which matches the existing UseTechPro product "Gaming Hardware Guide" (prod_ULBm3tprYBTFQ6, price price_1TMVP8629u1snrD5IEe3WAp5, £9.99 one-time, no trial) in amount and terms. Switching the code to that Price ID is a separate, deliberate change.
- Does **not** run any live purchase, and does **not** use live Stripe keys.
- Does **not** touch Vercel, Supabase, Stripe, Cloudflare, DNS, or domains. The live site at `techpro-index-html.vercel.app` is unchanged.
- Does **not** add any analytics / tracking code to the pages (see Analytics section above — prepared, not activated).
- Does **not** cover iqapro or Monograph. Monograph is parked.

## What still needs Jim before any deploy or live sale

1. **Test Stripe keys confirmed** — test secret key + test webhook secret set in Vercel Preview (names only, never the values), and the test-mode end-to-end test above passing with evidence Jim has seen.
2. **Refund term confirmed** — 30 days is applied consistently everywhere in the build and in Chapter 1, matching the Stripe product. **Confirmed by Jim 2026-12-10 11:38.**
3. **Chapters 2–6 full text** — ✅ DONE 2026-12-10, proofread and corrected the same day (12,184 words) and wired into the build, gated behind `has_guide`. Jim's final approval of the text is still needed before any live sale. Still to check in the Preview test: chapters render and read well on a phone, and a signed-out visitor still sees only the locked summaries.
4. **Analytics approved** — Jim to approve Vercel Analytics (first choice) or Plausible before any tracking code is added, and the Privacy page updated to match.
5. **Deploy approval (separate)** — Jim says "go ahead to deploy" after reviewing this build / a preview. This build is not approval to deploy.
6. **Live test purchase approval (separate)** — one refundable £9.99 live purchase, only after test mode passes, Stripe live is verified, and Jim says so in the moment. Deploy approval is **not** live-purchase approval.
7. **Stripe "Paused" status** — the UseTechPro account status page (pasted 2026-12-10 11:06) shows **Status: Paused** with no label saying what is paused, while Payments/Payouts and many payment methods are listed as Active and there are no active verification tasks. Clarify what "Paused" refers to before relying on a live sale — a paused payout or capability would block money reaching Jim's bank.
8. **Ltd address — RESOLVED 2026-12-10 12:52.** UseTechPro Business details now show Milestone Educational London Ltd, International House, 36-38 Cornhill, London EC3V 3NG, with support email support@milestonelondon.com and statement descriptor TECHPROIO. Phone verification is Verified. Payout bank is now Tide / ClearBank ••••2525 (GBP Default, confirmed 2026-12-10 13:23); the personal Halifax ••••1942 has been removed from payouts. 81 Pettacre Close remains only as Jim's personal address under Management and ownership, for ID verification. Treasury lists the same ClearBank account three times (duplicates from repeated Add attempts) — tidy-up optional, do not remove without Jim's go-ahead.
9. **Supabase health** — "Techpro" project was Unhealthy with 0 users on 2026-12-10; confirm it recovers before relying on it for a live sale.
10. **Traffic** — where the 100 targeted visitors come from, and any paid-traffic cap (none in this plan by default). Success rule: ≥2 sales / 100 = continue; 1 = one fix, re-test once; 0 = stop.
