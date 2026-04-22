"use client";

import { useEffect, useMemo, useState } from "react";
import { Clock3, PauseCircle, PlayCircle, Save, TimerReset } from "lucide-react";

import { useTrackerStore } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function formatElapsed(seconds: number) {
  const hrs = Math.floor(seconds / 3600)
    .toString()
    .padStart(2, "0");
  const mins = Math.floor((seconds % 3600) / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");

  return `${hrs}:${mins}:${secs}`;
}

export default function Timer() {
  const hydrate = useTrackerStore((state) => state.hydrate);
  const addEntry = useTrackerStore((state) => state.addEntry);

  const [isRunning, setIsRunning] = useState(false);
  const [startedAt, setStartedAt] = useState<Date | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [reportedMinutes, setReportedMinutes] = useState(0);
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const interval = window.setInterval(() => {
      setElapsedSeconds((previous) => previous + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  const actualMinutes = useMemo(() => Math.round((elapsedSeconds / 60) * 10) / 10, [elapsedSeconds]);
  const gapMinutes = Math.round((reportedMinutes - actualMinutes) * 10) / 10;

  const startTimer = () => {
    setMessage("");

    if (!startedAt) {
      setStartedAt(new Date());
    }

    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setStartedAt(null);
    setElapsedSeconds(0);
    setReportedMinutes(0);
    setNote("");
    setMessage("Session reset. Nothing saved.");
  };

  const saveSession = () => {
    if (!startedAt || elapsedSeconds < 60) {
      setMessage("Track at least one minute before saving.");
      return;
    }

    const endedAt = new Date();

    addEntry({
      startedAt: startedAt.toISOString(),
      endedAt: endedAt.toISOString(),
      actualMinutes,
      reportedMinutes: reportedMinutes > 0 ? reportedMinutes : actualMinutes,
      note: note.trim()
    });

    setIsRunning(false);
    setStartedAt(null);
    setElapsedSeconds(0);
    setReportedMinutes(0);
    setNote("");
    setMessage("Session saved privately on this device.");
  };

  return (
    <Card className="border-cyan-500/20 bg-[#0f1724]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-cyan-200">
          <Clock3 className="h-5 w-5" />
          Private Session Tracker
        </CardTitle>
        <CardDescription>
          Log your true focused time and compare it against what you report. No account required.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="rounded-lg border border-[#253247] bg-[#0b1320] p-4 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Actual Focus Time</p>
          <p className="mt-2 font-mono text-4xl font-semibold text-cyan-300">{formatElapsed(elapsedSeconds)}</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-1 text-sm">
            <span className="text-slate-300">Reported minutes</span>
            <Input
              min={0}
              step={0.1}
              type="number"
              value={reportedMinutes}
              onChange={(event) => setReportedMinutes(Number(event.target.value))}
              placeholder="Enter what you reported"
            />
          </label>

          <div className="rounded-md border border-[#253247] bg-[#0b1320] px-3 py-2 text-sm">
            <p className="text-slate-400">Current gap</p>
            <p className={gapMinutes >= 0 ? "text-amber-300" : "text-emerald-300"}>
              {gapMinutes >= 0 ? `+${gapMinutes}` : gapMinutes} minutes
            </p>
          </div>
        </div>

        <label className="space-y-1 text-sm">
          <span className="text-slate-300">Context note (optional)</span>
          <Textarea
            maxLength={500}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="What did you work on? Keep this anonymous and specific to the task."
          />
        </label>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {!isRunning ? (
            <Button onClick={startTimer}>
              <PlayCircle className="mr-2 h-4 w-4" />
              Start
            </Button>
          ) : (
            <Button variant="secondary" onClick={pauseTimer}>
              <PauseCircle className="mr-2 h-4 w-4" />
              Pause
            </Button>
          )}
          <Button variant="outline" onClick={resetTimer}>
            <TimerReset className="mr-2 h-4 w-4" />
            Reset
          </Button>
          <Button variant="secondary" onClick={saveSession}>
            <Save className="mr-2 h-4 w-4" />
            Save Session
          </Button>
        </div>

        <p className="text-sm text-slate-400">{message}</p>
      </CardFooter>
    </Card>
  );
}
