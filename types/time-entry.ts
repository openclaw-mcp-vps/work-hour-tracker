export interface TimeEntry {
  id: string;
  startedAt: string;
  endedAt: string;
  actualMinutes: number;
  reportedMinutes: number;
  note: string;
  createdAt: string;
}

export interface TimeEntryInput {
  startedAt: string;
  endedAt: string;
  actualMinutes: number;
  reportedMinutes: number;
  note?: string;
}
