import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { checkoutAcknowledged?: boolean } | null;

  if (!body?.checkoutAcknowledged) {
    return NextResponse.json(
      { error: "Checkout acknowledgment required." },
      {
        status: 400
      }
    );
  }

  const response = NextResponse.json({ unlocked: true });

  response.cookies.set("wh_access", "granted", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });

  return response;
}
