import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/constants";
import { readServerStore, writeServerStore } from "@/lib/server-store";

interface AccessPayload {
  sessionId?: string;
}

function makeAnonAccessToken(sessionId: string): string {
  return createHash("sha256").update(sessionId).digest("hex").slice(0, 40);
}

export async function POST(request: NextRequest) {
  const payload = (await request.json()) as AccessPayload;
  if (!payload.sessionId) {
    return NextResponse.json({ error: "sessionId is required" }, { status: 400 });
  }

  const store = await readServerStore();
  const paidSession = store.paidSessions[payload.sessionId];

  if (!paidSession) {
    return NextResponse.json(
      {
        error:
          "Session not found. Confirm your webhook is connected and the session_id comes from a completed Stripe checkout.",
      },
      { status: 403 },
    );
  }

  const accessToken = makeAnonAccessToken(payload.sessionId);

  store.paidSessions[payload.sessionId] = {
    ...paidSession,
    redeemed: true,
  };
  store.syncSnapshots[accessToken] ??= {
    updatedAt: new Date().toISOString(),
    entries: [],
  };
  await writeServerStore(store);

  const response = NextResponse.json({ message: "Premium access activated." });
  response.cookies.set(ACCESS_COOKIE, accessToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ message: "Access revoked on this device." });
  response.cookies.delete(ACCESS_COOKIE);
  return response;
}
