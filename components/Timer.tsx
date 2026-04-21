"use client";

import { useEffect, useMemo, useState } from "react";
import { differenceInSeconds } from "date-fns";
import { Pause, Play, Save } from "lucide-react";
import { useTrackerStore } from "@/lib/storage";
import type { EntryType } from "@/types";

function prettySeconds(totalSeconds: number): string {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

export default function TimerPanel() {
  const timer = useTrackerStore((state) => state.timer);
  const startTimer = useTrackerStore((state) => state.startTimer);
  const stopTimer = useTrackerStore((state) => state.stopTimer);
  const cancelTimer = useTrackerStore((state) => state.cancelTimer);
  const addManualEntry = useTrackerStore((state) => state.addManualEntry);

  const [selectedType, setSelectedType] = useState<EntryType>("actual");
  const [note, setNote] = useState("");
  const [manualMinutes, setManualMinutes] = useState("30");
  const [manualNote, setManualNote] = useState("");
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!timer.isRunning || !timer.startedAt) {
      setElapsed(0);
      return;
    }

    const tick = () => {
      const seconds = Math.max(
        differenceInSeconds(new Date(), new Date(timer.startedAt as string)),
        0,
      );
      setElapsed(seconds);
    };

    tick();
    const interval = window.setInterval(tick, 1000);
    return () => window.clearInterval(interval);
  }, [timer.isRunning, timer.startedAt]);

  const statusText = useMemo(() => {
    if (!timer.isRunning) {
      return "Not running";
    }
    return `${timer.type === "actual" ? "Actual" : "Reported"} timer running`;
  }, [timer.isRunning, timer.type]);

  return (
    <section className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-6">
      <h2 className="text-2xl font-semibold text-white">Session Timer</h2>
      <p className="mt-2 text-sm text-[#9ba7b4]">
        Track one session at a time. Use Actual for true focused output and Reported for what you submit externally.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Session Type</p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setSelectedType("actual")}
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                selectedType === "actual"
                  ? "bg-[#4fd1a5] text-[#0b1410]"
                  : "border border-[#2b394b] text-[#d4dde7]"
              }`}
            >
              Actual
            </button>
            <button
              type="button"
              onClick={() => setSelectedType("reported")}
              className={`rounded-md px-4 py-2 text-sm font-medium ${
                selectedType === "reported"
                  ? "bg-[#4fd1a5] text-[#0b1410]"
                  : "border border-[#2b394b] text-[#d4dde7]"
              }`}
            >
              Reported
            </button>
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Optional Note</span>
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Feature work, client edits, bug triage..."
            className="w-full rounded-md border border-[#2b394b] bg-[#0f1722] px-3 py-2 text-sm text-white outline-none focus:border-[#4fd1a5]"
          />
        </label>
      </div>

      <div className="mt-6 rounded-xl border border-[#243244] bg-[#0f1722] p-5">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Current Timer</p>
        <p className="mt-2 text-4xl font-semibold text-white">{prettySeconds(elapsed)}</p>
        <p className="mt-1 text-sm text-[#9ba7b4]">{statusText}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {!timer.isRunning ? (
            <button
              type="button"
              onClick={() => startTimer(selectedType, note.trim())}
              className="inline-flex items-center gap-2 rounded-md bg-[#4fd1a5] px-4 py-2 font-semibold text-[#0b1410] hover:bg-[#31b38b]"
            >
              <Play className="h-4 w-4" />
              Start
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  stopTimer();
                  setNote("");
                }}
                className="inline-flex items-center gap-2 rounded-md bg-[#4fd1a5] px-4 py-2 font-semibold text-[#0b1410] hover:bg-[#31b38b]"
              >
                <Save className="h-4 w-4" />
                Stop and Save
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelTimer();
                  setNote("");
                }}
                className="inline-flex items-center gap-2 rounded-md border border-[#2b394b] px-4 py-2 font-medium text-[#d4dde7] hover:border-[#3b4c63]"
              >
                <Pause className="h-4 w-4" />
                Cancel
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-[#243244] bg-[#0f1722] p-5">
        <h3 className="text-lg font-semibold text-white">Quick Manual Entry</h3>
        <p className="mt-1 text-sm text-[#9ba7b4]">
          Useful when you forgot to start a timer or need to capture short bursts.
        </p>

        <div className="mt-4 grid gap-3 md:grid-cols-[auto_auto_1fr_auto]">
          <select
            value={selectedType}
            onChange={(event) => setSelectedType(event.target.value as EntryType)}
            className="rounded-md border border-[#2b394b] bg-[#111a27] px-3 py-2 text-sm text-white"
          >
            <option value="actual">Actual</option>
            <option value="reported">Reported</option>
          </select>
          <input
            inputMode="decimal"
            value={manualMinutes}
            onChange={(event) => setManualMinutes(event.target.value)}
            className="rounded-md border border-[#2b394b] bg-[#111a27] px-3 py-2 text-sm text-white"
            placeholder="Minutes"
          />
          <input
            value={manualNote}
            onChange={(event) => setManualNote(event.target.value)}
            className="rounded-md border border-[#2b394b] bg-[#111a27] px-3 py-2 text-sm text-white"
            placeholder="What was this block?"
          />
          <button
            type="button"
            onClick={() => {
              const parsed = Number(manualMinutes);
              if (!Number.isFinite(parsed) || parsed <= 0) {
                return;
              }
              addManualEntry({
                type: selectedType,
                durationMinutes: parsed,
                note: manualNote.trim(),
              });
              setManualNote("");
            }}
            className="rounded-md bg-[#4fd1a5] px-4 py-2 text-sm font-semibold text-[#0b1410] hover:bg-[#31b38b]"
          >
            Save
          </button>
        </div>
      </div>
    </section>
  );
}
