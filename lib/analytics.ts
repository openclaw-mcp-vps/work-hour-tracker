import {
  eachDayOfInterval,
  endOfDay,
  format,
  isAfter,
  isBefore,
  startOfDay,
  subDays,
} from "date-fns";
import type { AnalyticsInsight, DailySeriesPoint, TimeEntry, TrackerSummary } from "@/types";

export function summarizeEntries(entries: TimeEntry[]): TrackerSummary {
  const actualMinutes = entries
    .filter((entry) => entry.type === "actual")
    .reduce((total, entry) => total + entry.durationMinutes, 0);

  const reportedMinutes = entries
    .filter((entry) => entry.type === "reported")
    .reduce((total, entry) => total + entry.durationMinutes, 0);

  const gapMinutes = reportedMinutes - actualMinutes;
  const efficiencyRatio = reportedMinutes > 0 ? actualMinutes / reportedMinutes : 1;

  return {
    actualMinutes,
    reportedMinutes,
    gapMinutes,
    efficiencyRatio,
  };
}

export function toHours(minutes: number): string {
  return `${(minutes / 60).toFixed(1)}h`;
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  if (hours === 0) {
    return `${mins}m`;
  }
  return `${hours}h ${mins}m`;
}

export function buildDailySeries(entries: TimeEntry[], days = 14): DailySeriesPoint[] {
  const end = endOfDay(new Date());
  const start = startOfDay(subDays(end, days - 1));

  return eachDayOfInterval({ start, end }).map((day) => {
    const dayStart = startOfDay(day);
    const dayEnd = endOfDay(day);

    const dayEntries = entries.filter((entry) => {
      const stamp = new Date(entry.startAt);
      return !isBefore(stamp, dayStart) && !isAfter(stamp, dayEnd);
    });

    const { actualMinutes, reportedMinutes, gapMinutes } = summarizeEntries(dayEntries);

    return {
      date: format(day, "yyyy-MM-dd"),
      label: format(day, "MMM d"),
      actualMinutes: Number(actualMinutes.toFixed(2)),
      reportedMinutes: Number(reportedMinutes.toFixed(2)),
      gapMinutes: Number(gapMinutes.toFixed(2)),
    };
  });
}

export function generateInsights(entries: TimeEntry[]): AnalyticsInsight[] {
  if (entries.length === 0) {
    return [
      {
        title: "No data yet",
        detail: "Run one Actual session and one Reported session to unlock trend analysis.",
        severity: "neutral",
      },
    ];
  }

  const summary = summarizeEntries(entries);
  const consistency = summary.reportedMinutes === 0 ? 1 : summary.actualMinutes / summary.reportedMinutes;

  const insights: AnalyticsInsight[] = [];

  if (consistency >= 0.85) {
    insights.push({
      title: "Strong alignment",
      detail: "Your reported time is close to your actual productive output. Over-reporting risk is low.",
      severity: "positive",
    });
  } else if (consistency >= 0.65) {
    insights.push({
      title: "Moderate gap",
      detail: "Your reported hours are drifting above actual output. Add focused blocks before reporting.",
      severity: "warning",
    });
  } else {
    insights.push({
      title: "High pressure pattern",
      detail: "Reported time is significantly above actual productivity. Rework scope estimates or meeting load.",
      severity: "warning",
    });
  }

  const last7Days = buildDailySeries(entries, 7);
  const avgGap =
    last7Days.reduce((sum, point) => sum + point.gapMinutes, 0) /
    Math.max(last7Days.length, 1);

  if (avgGap > 60) {
    insights.push({
      title: "Daily gap above 1 hour",
      detail: "You are absorbing hidden time pressure daily. Protect two deep-work blocks in your calendar.",
      severity: "warning",
    });
  } else {
    insights.push({
      title: "Gap is contained",
      detail: "Your average daily gap is manageable. Keep logging to spot spike days early.",
      severity: "positive",
    });
  }

  const actualOnly = entries.filter((entry) => entry.type === "actual").length;
  const reportedOnly = entries.filter((entry) => entry.type === "reported").length;
  if (actualOnly < reportedOnly / 2) {
    insights.push({
      title: "Under-tracking actual work",
      detail: "You log reported time more often than actual focus time. Capture short deep-work bursts to improve accuracy.",
      severity: "neutral",
    });
  }

  return insights;
}
