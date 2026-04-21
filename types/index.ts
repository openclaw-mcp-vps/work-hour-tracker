export type EntryType = "actual" | "reported";
export type EntrySource = "timer" | "manual";

export interface TimeEntry {
  id: string;
  type: EntryType;
  startAt: string;
  endAt: string;
  durationMinutes: number;
  note: string;
  source: EntrySource;
  createdAt: string;
}

export interface TrackerSummary {
  actualMinutes: number;
  reportedMinutes: number;
  gapMinutes: number;
  efficiencyRatio: number;
}

export interface DailySeriesPoint {
  date: string;
  label: string;
  actualMinutes: number;
  reportedMinutes: number;
  gapMinutes: number;
}

export interface AnalyticsInsight {
  title: string;
  detail: string;
  severity: "positive" | "warning" | "neutral";
}

export interface WebhookStore {
  paidSessions: Record<
    string,
    {
      createdAt: string;
      redeemed: boolean;
    }
  >;
  syncSnapshots: Record<
    string,
    {
      updatedAt: string;
      entries: TimeEntry[];
    }
  >;
}
