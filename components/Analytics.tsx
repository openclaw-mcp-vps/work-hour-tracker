"use client";

import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { buildDailySeries, generateInsights, summarizeEntries } from "@/lib/analytics";
import { useTrackerStore } from "@/lib/storage";

export default function AnalyticsPanel() {
  const hydrated = useTrackerStore((state) => state.hydrated);
  const hydrate = useTrackerStore((state) => state.hydrate);
  const entries = useTrackerStore((state) => state.entries);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (!hydrated) {
      hydrate();
    }
  }, [hydrate, hydrated]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const series = buildDailySeries(entries, 14);
  const summary = summarizeEntries(entries);
  const insights = generateInsights(entries);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-6">
        <h2 className="text-2xl font-semibold text-white">14-Day Trend</h2>
        <p className="mt-2 text-sm text-[#9ba7b4]">
          Compare Actual and Reported time by day to catch pressure spikes before they become burnout.
        </p>
        <div className="mt-6 h-80">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid stroke="#223041" strokeDasharray="3 3" />
                <XAxis dataKey="label" stroke="#9ba7b4" />
                <YAxis stroke="#9ba7b4" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f1722",
                    border: "1px solid #2b394b",
                    borderRadius: "8px",
                    color: "#e6edf3",
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="actualMinutes" name="Actual (min)" stroke="#4fd1a5" strokeWidth={2} />
                <Line
                  type="monotone"
                  dataKey="reportedMinutes"
                  name="Reported (min)"
                  stroke="#60a5fa"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-lg border border-dashed border-[#2b394b] bg-[#0f1722]" />
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-6">
        <h2 className="text-2xl font-semibold text-white">Daily Gap</h2>
        <div className="mt-6 h-72">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series}>
                <CartesianGrid stroke="#223041" strokeDasharray="3 3" />
                <XAxis dataKey="label" stroke="#9ba7b4" />
                <YAxis stroke="#9ba7b4" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f1722",
                    border: "1px solid #2b394b",
                    borderRadius: "8px",
                    color: "#e6edf3",
                  }}
                />
                <Legend />
                <Bar dataKey="gapMinutes" name="Gap Minutes" fill="#ff8b8b" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full rounded-lg border border-dashed border-[#2b394b] bg-[#0f1722]" />
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-[#223041] bg-[#141b24] p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Actual</p>
          <p className="mt-2 text-3xl font-bold text-white">{(summary.actualMinutes / 60).toFixed(1)}h</p>
        </article>
        <article className="rounded-xl border border-[#223041] bg-[#141b24] p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Reported</p>
          <p className="mt-2 text-3xl font-bold text-white">{(summary.reportedMinutes / 60).toFixed(1)}h</p>
        </article>
        <article className="rounded-xl border border-[#223041] bg-[#141b24] p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9ba7b4]">Alignment</p>
          <p className="mt-2 text-3xl font-bold text-white">{(summary.efficiencyRatio * 100).toFixed(0)}%</p>
        </article>
      </div>

      <div className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-6">
        <h2 className="text-2xl font-semibold text-white">Recommendations</h2>
        <div className="mt-4 space-y-3">
          {insights.map((insight) => (
            <article
              key={insight.title}
              className={`rounded-lg border p-4 ${
                insight.severity === "warning"
                  ? "border-[#583535] bg-[#2a1717]"
                  : insight.severity === "positive"
                    ? "border-[#275244] bg-[#11231d]"
                    : "border-[#2b394b] bg-[#0f1722]"
              }`}
            >
              <h3 className="font-semibold text-white">{insight.title}</h3>
              <p className="mt-1 text-sm text-[#c8d2dd]">{insight.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
