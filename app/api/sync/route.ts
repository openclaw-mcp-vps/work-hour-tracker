import { createHash } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const storeDirectory = path.join(process.cwd(), ".data");
const storePath = path.join(storeDirectory, "sync-store.json");

type SyncStore = Record<
  string,
  {
    encryptedPayload: string;
    updatedAt: string;
  }
>;

function hasPremiumAccess(request: NextRequest) {
  return request.cookies.get("wh_access")?.value === "granted";
}

function stableHash(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

async function readStore(): Promise<SyncStore> {
  try {
    const raw = await fs.readFile(storePath, "utf8");
    const parsed = JSON.parse(raw) as unknown;

    if (!parsed || typeof parsed !== "object") {
      return {};
    }

    return parsed as SyncStore;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return {};
    }

    throw error;
  }
}

async function writeStore(store: SyncStore) {
  await fs.mkdir(storeDirectory, { recursive: true });
  await fs.writeFile(storePath, JSON.stringify(store, null, 2), "utf8");
}

export async function GET(request: NextRequest) {
  if (!hasPremiumAccess(request)) {
    return NextResponse.json({ error: "Premium access required." }, { status: 403 });
  }

  const syncHash = request.nextUrl.searchParams.get("syncHash");
  if (!syncHash) {
    return NextResponse.json({ error: "Missing syncHash." }, { status: 400 });
  }

  const store = await readStore();
  const key = stableHash(syncHash);
  const record = store[key];

  if (!record) {
    return NextResponse.json({ error: "No backup found." }, { status: 404 });
  }

  return NextResponse.json(record);
}

export async function POST(request: NextRequest) {
  if (!hasPremiumAccess(request)) {
    return NextResponse.json({ error: "Premium access required." }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as
    | {
        syncHash?: string;
        encryptedPayload?: string;
      }
    | null;

  if (!body?.syncHash || !body?.encryptedPayload) {
    return NextResponse.json({ error: "syncHash and encryptedPayload are required." }, { status: 400 });
  }

  const store = await readStore();
  const key = stableHash(body.syncHash);
  const updatedAt = new Date().toISOString();

  store[key] = {
    encryptedPayload: body.encryptedPayload,
    updatedAt
  };

  await writeStore(store);

  return NextResponse.json({ synced: true, updatedAt });
}
