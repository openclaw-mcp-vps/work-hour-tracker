"use client";

import { create } from "zustand";
import { isValid, parseISO } from "date-fns";

import type { TimeEntry, TimeEntryInput } from "@/types/time-entry";

const STORAGE_KEY = "work-hour-tracker.entries.v1";

interface TrackerState {
  entries: TimeEntry[];
  hydrated: boolean;
  hydrate: () => void;
  addEntry: (entry: TimeEntryInput) => TimeEntry;
  removeEntry: (id: string) => void;
  replaceEntries: (entries: TimeEntry[]) => void;
  clearEntries: () => void;
}

function clampMinutes(value: number) {
  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }

  return Math.round(value * 10) / 10;
}

function normalizeEntry(entry: Partial<TimeEntry>): TimeEntry | null {
  if (!entry.startedAt || !entry.endedAt || typeof entry.actualMinutes !== "number") {
    return null;
  }

  const parsedStart = parseISO(entry.startedAt);
  const parsedEnd = parseISO(entry.endedAt);

  if (!isValid(parsedStart) || !isValid(parsedEnd)) {
    return null;
  }

  return {
    id: entry.id ?? crypto.randomUUID(),
    startedAt: parsedStart.toISOString(),
    endedAt: parsedEnd.toISOString(),
    actualMinutes: clampMinutes(entry.actualMinutes),
    reportedMinutes: clampMinutes(entry.reportedMinutes ?? entry.actualMinutes),
    note: typeof entry.note === "string" ? entry.note.slice(0, 500) : "",
    createdAt:
      typeof entry.createdAt === "string" && isValid(parseISO(entry.createdAt))
        ? entry.createdAt
        : new Date().toISOString()
  };
}

function readEntriesFromStorage(): TimeEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((entry) => normalizeEntry(entry as Partial<TimeEntry>))
      .filter((entry): entry is TimeEntry => entry !== null)
      .sort((a, b) => b.startedAt.localeCompare(a.startedAt));
  } catch {
    return [];
  }
}

function writeEntriesToStorage(entries: TimeEntry[]) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export const useTrackerStore = create<TrackerState>((set, get) => ({
  entries: [],
  hydrated: false,
  hydrate: () => {
    if (get().hydrated) {
      return;
    }

    const entries = readEntriesFromStorage();
    set({ entries, hydrated: true });
  },
  addEntry: (entry) => {
    const normalized = normalizeEntry({
      ...entry,
      note: entry.note ?? ""
    });

    if (!normalized) {
      throw new Error("Invalid time entry.");
    }

    set((state) => {
      const entries = [normalized, ...state.entries].sort((a, b) =>
        b.startedAt.localeCompare(a.startedAt)
      );
      writeEntriesToStorage(entries);
      return { entries };
    });

    return normalized;
  },
  removeEntry: (id) => {
    set((state) => {
      const entries = state.entries.filter((entry) => entry.id !== id);
      writeEntriesToStorage(entries);
      return { entries };
    });
  },
  replaceEntries: (entries) => {
    const normalized = entries
      .map((entry) => normalizeEntry(entry))
      .filter((entry): entry is TimeEntry => entry !== null)
      .sort((a, b) => b.startedAt.localeCompare(a.startedAt));

    writeEntriesToStorage(normalized);
    set({ entries: normalized, hydrated: true });
  },
  clearEntries: () => {
    writeEntriesToStorage([]);
    set({ entries: [] });
  }
}));

export function exportEntries(entries: TimeEntry[]) {
  return entries.map((entry) => ({ ...entry }));
}
