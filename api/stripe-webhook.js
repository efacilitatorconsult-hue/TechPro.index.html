// TechPro — Stripe webhook (Node.js runtime, Web fetch handler).
// Prepared 2026-12-11, NOT deployed. Replaces the (req, res) handler in
// api/stripe-webhook.js on the preview/test-9-99 branch.
//
// Why the change: the old handler only accepted req.body as a Buffer or
// string. Vercel's Node helpers parse a JSON request body into an object
// before a (req, res) handler runs, and Stripe sends
// Content-Type: application/json — so getRawBody() would return null and
// the handler would reply 400 "Raw request body required", even after
// Deployment Protection stops blocking Stripe at the edge (401).
// A fetch-style POST handler receives the standard Request, so
// request.text() returns the exact bytes Stripe signed, before any
// parsing. Signature verification is unchanged and must stay on.
//
// One path only: one-time guide purchase via checkout.session.completed.
// Uses STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET from the environment
// only — never hard-code a secret. Never mix live and test secrets.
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

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });
}

export async function POST(request) {
  const sig = request.headers.get('stripe-signature');
  if (!sig) {
    return json({ error: 'Missing stripe-signature header' }, 400);
  }

  // Exact raw bytes, read before anything parses the body.
  const rawBody = await request.text();
  if (!rawBody) {
    console.error('Webhook: empty body — refusing to verify signature');
    return json(
      { error: 'Raw request body required for signature verification' },
      400
    );
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook verification failed:', err.message);
    return json({ error: 'Webhook verification failed' }, 400);
  }

  // Record the event for audit (best effort — a logging failure must not
  // block granting access, but it is logged). Only event_id/event_type:
  // the table's recorded columns are event_id, created_at, event_type —
  // there is no payload column, and supabase-js returns insert errors
  // rather than throwing, so the old payload insert would have failed
  // silently and left no audit row to verify the test against.
  const { error: auditError } = await supabase
    .from('stripe_webhook_events')
    .insert({ event_id: event.id, event_type: event.type });
  if (auditError) {
    console.warn('Could not log webhook event (stripe_webhook_events):', auditError.message);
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
      return json({ received: true, granted: false });
    }

    if (!userId) {
      console.error('Webhook: one-time payment completed but no user id on the session. Session:', session.id);
      return json({ received: true, granted: false, error: 'no user id' });
    }

    // Omit stripe_customer_id when Stripe sent no customer (common for a
    // one-time payment checkout) rather than writing null over any
    // existing value on a retry.
    const accessRow = {
      user_id: userId,
      stripe_session_id: session.id,
      has_guide: true,
      guide_purchased_at: new Date().toISOString(),
    };
    if (customerId) accessRow.stripe_customer_id = customerId;

    const { error } = await supabase
      .from('user_access')
      .upsert(accessRow, { onConflict: 'user_id' });

    if (error) {
      console.error('Webhook: failed to grant guide access:', error);
      return json({ error: 'Failed to record guide purchase' }, 500);
    }

    // Deliberately do NOT set is_premium_subscriber. There is no
    // subscription in this test, and a guide purchase must never be
    // revoked by a subscription event.
    console.log(`Webhook: guide access granted for user ${userId}, session ${session.id}`);
    return json({ received: true, granted: true });
  }

  // No other event grants or revokes guide access in this test.
  console.log(`Webhook: ignored event type ${event.type}`);
  return json({ received: true, granted: false });
}
