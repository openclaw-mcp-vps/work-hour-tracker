import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { WebhookStore } from "@/types";

const STORE_PATH = join(process.cwd(), ".data", "work-hour-tracker.json");

const EMPTY_STORE: WebhookStore = {
  paidSessions: {},
  syncSnapshots: {},
};

export async function readServerStore(): Promise<WebhookStore> {
  try {
    const raw = await readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as WebhookStore;

    return {
      paidSessions: parsed.paidSessions ?? {},
      syncSnapshots: parsed.syncSnapshots ?? {},
    };
  } catch {
    return EMPTY_STORE;
  }
}

export async function writeServerStore(store: WebhookStore): Promise<void> {
  await mkdir(dirname(STORE_PATH), { recursive: true });
  await writeFile(STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}
