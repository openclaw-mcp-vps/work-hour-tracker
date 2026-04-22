"use client";

import { useEffect } from "react";
import { format, formatDistanceStrict, parseISO } from "date-fns";
import { Trash2 } from "lucide-react";

import { useTrackerStore } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

export default function TimeEntry() {
  const hydrate = useTrackerStore((state) => state.hydrate);
  const entries = useTrackerStore((state) => state.entries);
  const removeEntry = useTrackerStore((state) => state.removeEntry);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sessions</CardTitle>
        <CardDescription>
          Your local timeline of focused work versus reported time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {entries.length === 0 ? (
          <p className="rounded-md border border-dashed border-[#31425d] bg-[#0f1724] p-4 text-sm text-slate-400">
            No entries yet. Start a timer session to create your first private record.
          </p>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => {
              const actual = entry.actualMinutes;
              const reported = entry.reportedMinutes;
              const gap = Math.round((reported - actual) * 10) / 10;
              const start = parseISO(entry.startedAt);
              const end = parseISO(entry.endedAt);

              return (
                <article
                  key={entry.id}
                  className="rounded-lg border border-[#2a3448] bg-[#0f1724] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-slate-100">
                        {format(start, "EEE, MMM d · HH:mm")} to {format(end, "HH:mm")}
                      </p>
                      <p className="text-xs text-slate-400">
                        Session length: {formatDistanceStrict(start, end)}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeEntry(entry.id)}
                      aria-label="Delete entry"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="mt-3 grid gap-2 text-sm md:grid-cols-3">
                    <p>
                      Actual: <span className="font-semibold text-cyan-300">{actual} min</span>
                    </p>
                    <p>
                      Reported: <span className="font-semibold text-slate-100">{reported} min</span>
                    </p>
                    <p>
                      Gap:{" "}
                      <span className={gap >= 0 ? "font-semibold text-amber-300" : "font-semibold text-emerald-300"}>
                        {gap >= 0 ? `+${gap}` : gap} min
                      </span>
                    </p>
                  </div>

                  {entry.note ? <p className="mt-3 text-sm text-slate-300">{entry.note}</p> : null}
                </article>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
