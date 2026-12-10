// TechPro test build — checkout API (TEST MODE ONLY)
// One product only: Gaming Hardware Guide, £9.99 once, VAT-inclusive.
// No subscription, no trial, no Premium path.
// Uses STRIPE_SECRET_KEY from the environment only — never hard-code a key.
// In test mode this must be a sk_test_ key. Never set a sk_live_ key here
// until Stripe live is verified and Jim has separately approved a live sale.
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
});

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ error: 'Unauthorized: Missing authorization header' });
    }
    const token = authHeader.startsWith('Bearer ')
      ? authHeader.slice('Bearer '.length).trim()
      : authHeader.trim();

    const { data: authData, error: authErr } = await supabase.auth.getUser(token);
    if (authErr || !authData?.user) {
      return res.status(401).json({ error: 'Unauthorized: Invalid token' });
    }
    const userId = authData.user.id;

    const email = req.body?.email;
    if (!email) {
      return res.status(400).json({ error: 'Missing email in request body' });
    }

    // Only 'guide' is honoured. Any other plan is rejected — never fall
    // through to a subscription. This is the fix for the old £29.00 bug:
    // the old code ignored the plan and always created a subscription.
    const plan = req.body?.plan;
    if (plan !== 'guide') {
      return res.status(400).json({ error: "Invalid plan. Only 'guide' is sold in this test." });
    }

    // One-time payment, inline price_data (no Stripe Price ID needed).
    // Matches the existing UseTechPro Stripe product "Gaming Hardware Guide"
    // (£9.99, one-time, prod_ULBm3tprYBTFQ6) in amount and terms, but the
    // code does not depend on that Price ID. If Jim later wants the code to
    // use the live Price ID price_1TMVP8629u1snrD5IEe3WAp5 instead, that is
    // a separate, deliberate change — do not invent or swap Price IDs here.
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: 'TechPro Gaming Hardware Guide',
              description: 'Complete gaming hardware guide (Chapters 1–6) — one-time purchase, yours to keep',
            },
            unit_amount: 999, // £9.99, one-time — NOT 2900, NOT a subscription
          },
          quantity: 1,
        },
      ],
      mode: 'payment', // one-time — NOT 'subscription'. No recurring, no trial.
      billing_address_collection: 'auto',
      customer_email: email,
      client_reference_id: userId,
      success_url: `${req.headers.origin || process.env.SITE_URL}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin || process.env.SITE_URL}/`,
      metadata: {
        product: 'techpro_guide',
        plan: 'one_time',
        user_id: userId,
      },
    });

    return res.status(200).json({ url: session.url, sessionId: session.id });
  } catch (error) {
    console.error('Checkout session error:', error);
    return res.status(500).json({
      error: error?.message || 'Error creating checkout session',
    });
  }
}
