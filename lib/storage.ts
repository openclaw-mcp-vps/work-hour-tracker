"use client";

import { differenceInSeconds } from "date-fns";
import { create } from "zustand";
import type { EntryType, TimeEntry } from "@/types";

const STORAGE_KEY = "work-hour-tracker:v1";

interface TimerState {
  isRunning: boolean;
  type: EntryType;
  startedAt: string | null;
  note: string;
}

interface TrackerStore {
  hydrated: boolean;
  entries: TimeEntry[];
  timer: TimerState;
  hydrate: () => void;
  startTimer: (type: EntryType, note: string) => void;
  stopTimer: () => void;
  cancelTimer: () => void;
  addManualEntry: (input: { type: EntryType; durationMinutes: number; note: string }) => void;
  removeEntry: (id: string) => void;
  replaceEntries: (entries: TimeEntry[]) => void;
  clearEntries: () => void;
}

function persistEntries(entries: TimeEntry[]): void {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

function readEntries(): TimeEntry[] {
  if (typeof window === "undefined") {
    return [];
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw) as TimeEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function makeEntry(input: {
  type: EntryType;
  startAt: string;
  endAt: string;
  durationMinutes: number;
  note: string;
  source: "timer" | "manual";
}): TimeEntry {
  return {
    id: crypto.randomUUID(),
    type: input.type,
    startAt: input.startAt,
    endAt: input.endAt,
    durationMinutes: Number(input.durationMinutes.toFixed(2)),
    note: input.note,
    source: input.source,
    createdAt: new Date().toISOString(),
  };
}

export const useTrackerStore = create<TrackerStore>((set, get) => ({
  hydrated: false,
  entries: [],
  timer: {
    isRunning: false,
    type: "actual",
    startedAt: null,
    note: "",
  },
  hydrate: () => {
    if (get().hydrated) {
      return;
    }
    set({ entries: readEntries(), hydrated: true });
  },
  startTimer: (type, note) => {
    set({
      timer: {
        isRunning: true,
        type,
        startedAt: new Date().toISOString(),
        note,
      },
    });
  },
  stopTimer: () => {
    const state = get();
    if (!state.timer.isRunning || !state.timer.startedAt) {
      return;
    }

    const endAt = new Date().toISOString();
    const seconds = Math.max(
      differenceInSeconds(new Date(endAt), new Date(state.timer.startedAt)),
      1,
    );
    const minutes = seconds / 60;

    const entry = makeEntry({
      type: state.timer.type,
      startAt: state.timer.startedAt,
      endAt,
      durationMinutes: minutes,
      note: state.timer.note,
      source: "timer",
    });

    const nextEntries = [entry, ...state.entries].sort(
      (a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime(),
    );

    persistEntries(nextEntries);

    set({
      entries: nextEntries,
      timer: {
        isRunning: false,
        type: state.timer.type,
        startedAt: null,
        note: "",
      },
    });
  },
  cancelTimer: () => {
    set((state) => ({
      timer: {
        isRunning: false,
        type: state.timer.type,
        startedAt: null,
        note: "",
      },
    }));
  },
  addManualEntry: ({ type, durationMinutes, note }) => {
    const now = new Date();
    const startAt = new Date(now.getTime() - durationMinutes * 60_000).toISOString();
    const endAt = now.toISOString();

    const entry = makeEntry({
      type,
      startAt,
      endAt,
      durationMinutes,
      note,
      source: "manual",
    });

    const nextEntries = [entry, ...get().entries].sort(
      (a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime(),
    );

    persistEntries(nextEntries);
    set({ entries: nextEntries });
  },
  removeEntry: (id) => {
    const nextEntries = get().entries.filter((entry) => entry.id !== id);
    persistEntries(nextEntries);
    set({ entries: nextEntries });
  },
  replaceEntries: (entries) => {
    const sorted = [...entries].sort(
      (a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime(),
    );
    persistEntries(sorted);
    set({ entries: sorted });
  },
  clearEntries: () => {
    persistEntries([]);
    set({ entries: [] });
  },
}));
