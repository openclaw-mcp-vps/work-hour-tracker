import { NextResponse } from "next/server";

import { initializeLemonSqueezy, verifyWebhookSignature, type LemonWebhookEvent } from "@/lib/lemonsqueezy";

export async function POST(request: Request) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Webhook secret is not configured." }, { status: 503 });
  }

  initializeLemonSqueezy();

  const rawBody = await request.text();
  const signature = request.headers.get("x-signature");

  const isValid = verifyWebhookSignature(rawBody, signature, webhookSecret);
  if (!isValid) {
    return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  }

  const payload = JSON.parse(rawBody) as LemonWebhookEvent;

  const eventName = payload.meta?.event_name ?? "unknown";

  if (eventName === "order_created" || eventName === "subscription_created") {
    return NextResponse.json({ received: true, premiumEvent: eventName });
  }

  return NextResponse.json({ received: true, ignoredEvent: eventName });
}
