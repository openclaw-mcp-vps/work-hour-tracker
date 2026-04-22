"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { format, parseISO, startOfDay, subDays } from "date-fns";
import { ArrowDownUp, CloudUpload, Lock } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { decryptPayload, deriveSyncHash, encryptPayload } from "@/lib/encryption";
import { exportEntries, useTrackerStore } from "@/lib/storage";
import type { TimeEntry } from "@/types/time-entry";

interface ChartDatum {
  day: string;
  actual: number;
  reported: number;
}

function toHours(minutes: number) {
  return Math.round((minutes / 60) * 100) / 100;
}

export default function Dashboard() {
  const hydrate = useTrackerStore((state) => state.hydrate);
  const entries = useTrackerStore((state) => state.entries);
  const replaceEntries = useTrackerStore((state) => state.replaceEntries);

  const [syncPhrase, setSyncPhrase] = useState("");
  const [passphrase, setPassphrase] = useState("");
  const [syncMessage, setSyncMessage] = useState("");
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const totals = useMemo(() => {
    return entries.reduce(
      (acc, entry) => {
        acc.actual += entry.actualMinutes;
        acc.reported += entry.reportedMinutes;
        return acc;
      },
      { actual: 0, reported: 0 }
    );
  }, [entries]);

  const chartData = useMemo<ChartDatum[]>(() => {
    const days = Array.from({ length: 7 }, (_, index) => {
      const dayDate = startOfDay(subDays(new Date(), 6 - index));
      const key = format(dayDate, "yyyy-MM-dd");

      return { key, day: format(dayDate, "EEE"), actual: 0, reported: 0 };
    });

    const map = new Map(days.map((day) => [day.key, day]));

    entries.forEach((entry) => {
      const key = format(parseISO(entry.startedAt), "yyyy-MM-dd");
      const bucket = map.get(key);
      if (!bucket) {
        return;
      }

      bucket.actual += toHours(entry.actualMinutes);
      bucket.reported += toHours(entry.reportedMinutes);
    });

    return days.map((day) => ({
      day: day.day,
      actual: Math.round(day.actual * 100) / 100,
      reported: Math.round(day.reported * 100) / 100
    }));
  }, [entries]);

  const averageGap = entries.length
    ? Math.round(((totals.reported - totals.actual) / entries.length) * 10) / 10
    : 0;

  async function syncToCloud() {
    if (!syncPhrase || !passphrase) {
      setSyncMessage("Enter a sync phrase and encryption passphrase.");
      return;
    }

    setSyncing(true);
    setSyncMessage("");

    try {
      const encryptedPayload = encryptPayload(exportEntries(entries), passphrase);
      const response = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          syncHash: deriveSyncHash(syncPhrase),
          encryptedPayload
        })
      });

      if (!response.ok) {
        throw new Error("Sync failed");
      }

      setSyncMessage("Encrypted backup stored. Only your passphrase can decrypt it.");
    } catch {
      setSyncMessage("Sync failed. Confirm premium access and retry.");
    } finally {
      setSyncing(false);
    }
  }

  async function restoreFromCloud() {
    if (!syncPhrase || !passphrase) {
      setSyncMessage("Enter a sync phrase and encryption passphrase.");
      return;
    }

    setSyncing(true);
    setSyncMessage("");

    try {
      const response = await fetch(`/api/sync?syncHash=${encodeURIComponent(deriveSyncHash(syncPhrase))}`);
      if (!response.ok) {
        throw new Error("No backup found");
      }

      const payload = (await response.json()) as { encryptedPayload: string };
      const decrypted = decryptPayload<TimeEntry[]>(payload.encryptedPayload, passphrase);

      if (!Array.isArray(decrypted)) {
        throw new Error("Invalid payload");
      }

      replaceEntries(decrypted);
      setSyncMessage("Backup restored to this device.");
    } catch {
      setSyncMessage("Restore failed. Check your phrase and passphrase.");
    } finally {
      setSyncing(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <Card className="bg-[#0f1724]">
          <CardHeader>
            <CardDescription>Actual Hours</CardDescription>
            <CardTitle className="text-2xl text-cyan-300">{toHours(totals.actual)}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-[#0f1724]">
          <CardHeader>
            <CardDescription>Reported Hours</CardDescription>
            <CardTitle className="text-2xl">{toHours(totals.reported)}</CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-[#0f1724]">
          <CardHeader>
            <CardDescription>Total Gap</CardDescription>
            <CardTitle className="text-2xl text-amber-300">
              {toHours(totals.reported - totals.actual)}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-[#0f1724]">
          <CardHeader>
            <CardDescription>Average Gap / Session</CardDescription>
            <CardTitle className="text-2xl">{averageGap} min</CardTitle>
          </CardHeader>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Last 7 Days: Actual vs Reported</CardTitle>
          <CardDescription>
            Use this to spot over-reporting patterns and rebalance your weekly planning.
          </CardDescription>
        </CardHeader>
        <CardContent className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="4 4" stroke="#2d3a4d" />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  background: "#0b1220",
                  border: "1px solid #2d3a4d",
                  color: "#e2e8f0"
                }}
              />
              <Legend />
              <Bar dataKey="actual" fill="#22d3ee" radius={[6, 6, 0, 0]} />
              <Bar dataKey="reported" fill="#f59e0b" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="border-cyan-500/20 bg-[#0f1724]">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-cyan-200">
            <Lock className="h-5 w-5" />
            Encrypted Cloud Sync
          </CardTitle>
          <CardDescription>
            Premium sync stores only encrypted payloads. Your data is unreadable without your passphrase.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <label className="block space-y-1 text-sm">
            <span className="text-slate-300">Sync phrase</span>
            <Input
              value={syncPhrase}
              onChange={(event) => setSyncPhrase(event.target.value)}
              placeholder="Example: sprint-journal-apr"
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span className="text-slate-300">Encryption passphrase</span>
            <Input
              type="password"
              value={passphrase}
              onChange={(event) => setPassphrase(event.target.value)}
              placeholder="Use a strong private passphrase"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <Button onClick={syncToCloud} disabled={syncing}>
              <CloudUpload className="mr-2 h-4 w-4" />
              Save Encrypted Backup
            </Button>
            <Button variant="secondary" onClick={restoreFromCloud} disabled={syncing}>
              <ArrowDownUp className="mr-2 h-4 w-4" />
              Restore Backup
            </Button>
          </div>
          <p className="text-sm text-slate-400">{syncMessage}</p>
        </CardContent>
      </Card>
    </div>
  );
}
