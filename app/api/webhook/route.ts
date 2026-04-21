import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { readServerStore, writeServerStore } from "@/lib/server-store";

interface StripeWebhookEvent {
  type: string;
  data: {
    object?: {
      id?: string;
      object?: string;
    };
  };
}

function parseStripeHeader(header: string): { timestamp: string; signatures: string[] } | null {
  const chunks = header.split(",").map((item) => item.trim());
  const timestampChunk = chunks.find((chunk) => chunk.startsWith("t="));
  const signatures = chunks
    .filter((chunk) => chunk.startsWith("v1="))
    .map((chunk) => chunk.replace("v1=", ""));

  if (!timestampChunk || signatures.length === 0) {
    return null;
  }

  return {
    timestamp: timestampChunk.replace("t=", ""),
    signatures,
  };
}

function verifyStripeSignature(payload: string, signatureHeader: string, secret: string): boolean {
  const parsed = parseStripeHeader(signatureHeader);
  if (!parsed) {
    return false;
  }

  const signedPayload = `${parsed.timestamp}.${payload}`;
  const expected = createHmac("sha256", secret).update(signedPayload).digest("hex");

  return parsed.signatures.some((signature) => {
    const expectedBuffer = Buffer.from(expected);
    const signatureBuffer = Buffer.from(signature);
    if (expectedBuffer.length !== signatureBuffer.length) {
      return false;
    }
    return timingSafeEqual(expectedBuffer, signatureBuffer);
  });
}

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: "Missing STRIPE_WEBHOOK_SECRET" }, { status: 500 });
  }

  const signatureHeader = request.headers.get("stripe-signature");
  if (!signatureHeader) {
    return NextResponse.json({ error: "Missing Stripe signature" }, { status: 400 });
  }

  const payload = await request.text();

  if (!verifyStripeSignature(payload, signatureHeader, webhookSecret)) {
    return NextResponse.json({ error: "Invalid Stripe signature" }, { status: 400 });
  }

  const event = JSON.parse(payload) as StripeWebhookEvent;

  if (event.type === "checkout.session.completed") {
    const sessionId = event.data.object?.id;
    if (sessionId) {
      const store = await readServerStore();
      store.paidSessions[sessionId] = {
        createdAt: new Date().toISOString(),
        redeemed: false,
      };
      await writeServerStore(store);
    }
  }

  return NextResponse.json({ received: true });
}
