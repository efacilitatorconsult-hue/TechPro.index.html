// TechPro test build — Stripe webhook, rewritten in Node.
// Replaces the old Deno api/stripe-webhook.ts (Deno.env / Deno.serve /
// esm.sh) so both API functions run on the same Node runtime.
// One path only: one-time guide purchase via checkout.session.completed.
// Uses STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET from the environment
// only — never hard-code a secret. In test mode use the TEST webhook
// secret for the test endpoint. Never mix live and test secrets: a live
// event signed with a test secret fails verification and the buyer pays
// but never gets the guide unlocked.
import Stripe from 'stripe';
import { createClient } from '@supabase/supabase-js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

// Service-role key is required here: the webhook writes user_access on
// behalf of the buyer, who is not signed in to Supabase at this point.
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

// Vercel Node functions receive the raw body via req.body when the
// content type is not JSON-parsed. To verify the signature reliably,
// configure the function to receive the raw body (see README §3).
// This handler accepts a Buffer / string raw body; if Vercel has already
// parsed it to an object, signature verification cannot be trusted and
// the event is rejected rather than granted.
function getRawBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  if (typeof req.body === 'string') return Buffer.from(req.body, 'utf8');
  return null;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const sig = req.headers['stripe-signature'];
  if (!sig) {
    return res.status(400).json({ error: 'Missing stripe-signature header' });
  }

  const rawBody = getRawBody(req);
  if (!rawBody) {
    console.error('Webhook: raw body not available — refusing to verify signature');
    return res.status(400).json({ error: 'Raw request body required for signature verification' });
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook verification failed:', err.message);
    return res.status(400).json({ error: 'Webhook verification failed' });
  }

  // Record the event for audit (best effort — a logging failure must not
  // block granting access, but it is logged).
  try {
    await supabase.from('stripe_webhook_events').insert({
      event_id: event.id,
      event_type: event.type,
      payload: { session_id: event.data?.object?.id || null },
    });
  } catch (e) {
    console.warn('Could not log webhook event (stripe_webhook_events):', e.message);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.client_reference_id || session.metadata?.user_id || null;
    const customerId = typeof session.customer === 'string' ? session.customer : null;

    // Only a one-time guide payment grants guide access.
    const isGuidePayment =
      session.mode === 'payment' && session.metadata?.plan === 'one_time';

    if (!isGuidePayment) {
      console.warn(
        'Webhook: checkout.session.completed was not a one-time guide payment ' +
          `(mode=${session.mode}, plan=${session.metadata?.plan}). Access NOT granted.`
      );
      return res.status(200).json({ received: true, granted: false });
    }

    if (!userId) {
      console.error('Webhook: one-time payment completed but no user id on the session. Session:', session.id);
      return res.status(200).json({ received: true, granted: false, error: 'no user id' });
    }

    const { error } = await supabase.from('user_access').upsert(
      {
        user_id: userId,
        stripe_customer_id: customerId,
        stripe_session_id: session.id,
        has_guide: true,
        guide_purchased_at: new Date().toISOString(),
      },
      { onConflict: 'user_id' }
    );

    if (error) {
      console.error('Webhook: failed to grant guide access:', error);
      return res.status(500).json({ error: 'Failed to record guide purchase' });
    }

    // Deliberately do NOT set is_premium_subscriber. There is no
    // subscription in this test, and a guide purchase must never be
    // revoked by a subscription event.
    console.log(`Webhook: guide access granted for user ${userId}, session ${session.id}`);
    return res.status(200).json({ received: true, granted: true });
  }

  // No other event grants or revokes guide access in this test.
  // In particular, customer.subscription.deleted must never revoke a
  // one-time guide purchase, and invoice events are not handled.
  console.log(`Webhook: ignored event type ${event.type}`);
  return res.status(200).json({ received: true, granted: false });
}
