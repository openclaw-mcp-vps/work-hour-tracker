import type { Metadata } from "next";
import Link from "next/link";
import Analytics from "@/components/Analytics";

export const metadata: Metadata = {
  title: "Analytics | Work Hour Tracker",
  description: "Visualize productivity and reporting gaps with anonymous trend analytics.",
};

export default function AnalyticsPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-6 py-10 md:px-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#9ba7b4]">Premium Analytics</p>
          <h1 className="text-3xl font-bold text-white">Actual vs Reported Insights</h1>
        </div>
        <div className="flex gap-2">
          <Link
            href="/tracker"
            className="rounded-md border border-[#2b394b] px-4 py-2 text-sm font-medium text-[#d4dde7] hover:border-[#3b4c63]"
          >
            Back to Tracker
          </Link>
          <Link
            href="/"
            className="rounded-md border border-[#2b394b] px-4 py-2 text-sm font-medium text-[#d4dde7] hover:border-[#3b4c63]"
          >
            Home
          </Link>
        </div>
      </header>

      <Analytics />
    </main>
  );
}
