"use client";

import { useEffect } from "react";
import { format } from "date-fns";
import { CloudDownload, CloudUpload, Trash2 } from "lucide-react";
import { summarizeEntries } from "@/lib/analytics";
import { useTrackerStore } from "@/lib/storage";

export default function TimeEntryList() {
  const hydrated = useTrackerStore((state) => state.hydrated);
  const hydrate = useTrackerStore((state) => state.hydrate);
  const entries = useTrackerStore((state) => state.entries);
  const removeEntry = useTrackerStore((state) => state.removeEntry);
  const replaceEntries = useTrackerStore((state) => state.replaceEntries);

  const summary = summarizeEntries(entries);

  useEffect(() => {
    if (!hydrated) {
      hydrate();
    }
  }, [hydrate, hydrated]);

  const uploadSnapshot = async () => {
    await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entries }),
    });
  };

  const downloadSnapshot = async () => {
    const response = await fetch("/api/sync", { method: "GET" });
    if (!response.ok) {
      return;
    }
    const payload = (await response.json()) as { entries: typeof entries };
    if (Array.isArray(payload.entries)) {
      replaceEntries(payload.entries);
    }
  };

  return (
    <section className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-white">Time Entries</h2>
          <p className="mt-1 text-sm text-[#9ba7b4]">Everything is stored anonymously. No identity fields are recorded.</p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={uploadSnapshot}
            className="inline-flex items-center gap-2 rounded-md border border-[#2b394b] px-3 py-2 text-sm text-[#d4dde7] hover:border-[#3b4c63]"
          >
            <CloudUpload className="h-4 w-4" />
            Sync Now
          </button>
          <button
            type="button"
            onClick={downloadSnapshot}
            className="inline-flex items-center gap-2 rounded-md border border-[#2b394b] px-3 py-2 text-sm text-[#d4dde7] hover:border-[#3b4c63]"
          >
            <CloudDownload className="h-4 w-4" />
            Restore
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-[#213041] bg-[#0f1722] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Actual</p>
          <p className="mt-1 text-2xl font-bold text-white">{(summary.actualMinutes / 60).toFixed(1)}h</p>
        </div>
        <div className="rounded-lg border border-[#213041] bg-[#0f1722] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Reported</p>
          <p className="mt-1 text-2xl font-bold text-white">{(summary.reportedMinutes / 60).toFixed(1)}h</p>
        </div>
        <div className="rounded-lg border border-[#213041] bg-[#0f1722] p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Gap (Reported - Actual)</p>
          <p className={`mt-1 text-2xl font-bold ${summary.gapMinutes > 0 ? "text-[#ff9b9b]" : "text-[#8ee8cc]"}`}>
            {(summary.gapMinutes / 60).toFixed(1)}h
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        {entries.length === 0 ? (
          <p className="rounded-lg border border-dashed border-[#2b394b] bg-[#0f1722] p-4 text-sm text-[#9ba7b4]">
            No entries yet. Start a timer above to capture your first actual vs reported session.
          </p>
        ) : (
          entries.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col gap-2 rounded-lg border border-[#223041] bg-[#0f1722] p-4 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-white">
                  {entry.type === "actual" ? "Actual" : "Reported"} • {(entry.durationMinutes / 60).toFixed(2)}h
                </p>
                <p className="text-xs text-[#9ba7b4]">
                  {format(new Date(entry.startAt), "MMM d, yyyy h:mm a")} • {entry.source}
                </p>
                {entry.note ? <p className="mt-1 text-sm text-[#d4dde7]">{entry.note}</p> : null}
              </div>

              <button
                type="button"
                onClick={() => removeEntry(entry.id)}
                className="inline-flex items-center gap-2 self-start rounded-md border border-[#4f2a2a] px-3 py-2 text-sm text-[#ffb8b8] hover:border-[#6a3838]"
              >
                <Trash2 className="h-4 w-4" />
                Remove
              </button>
            </article>
          ))
        )}
      </div>
    </section>
  );
}
