import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/constants";
import { readServerStore, writeServerStore } from "@/lib/server-store";
import type { TimeEntry } from "@/types";

interface SyncPayload {
  entries: TimeEntry[];
}

export async function GET(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ error: "Premium cookie missing" }, { status: 401 });
  }

  const store = await readServerStore();
  const snapshot = store.syncSnapshots[token];

  return NextResponse.json({
    updatedAt: snapshot?.updatedAt ?? null,
    entries: snapshot?.entries ?? [],
  });
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get(ACCESS_COOKIE)?.value;
  if (!token) {
    return NextResponse.json({ error: "Premium cookie missing" }, { status: 401 });
  }

  const payload = (await request.json()) as SyncPayload;
  if (!Array.isArray(payload.entries)) {
    return NextResponse.json({ error: "entries must be an array" }, { status: 400 });
  }

  const limited = payload.entries.slice(0, 1500);

  const store = await readServerStore();
  store.syncSnapshots[token] = {
    updatedAt: new Date().toISOString(),
    entries: limited,
  };

  await writeServerStore(store);

  return NextResponse.json({
    status: "ok",
    storedEntries: limited.length,
  });
}
