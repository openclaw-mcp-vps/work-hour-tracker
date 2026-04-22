import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import Timer from "@/components/Timer";
import TimeEntry from "@/components/TimeEntry";

export const dynamic = "force-dynamic";

export default async function TrackerPage() {
  const cookieStore = await cookies();
  const hasAccess = cookieStore.get("wh_access")?.value === "granted";

  if (!hasAccess) {
    redirect("/?paywall=1");
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-6 px-6 py-8 md:px-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Premium Tracker</p>
          <h1 className="text-2xl font-semibold">Log Actual vs Reported Work Time</h1>
        </div>
        <nav className="flex gap-2 text-sm">
          <Link
            href="/dashboard"
            className="rounded-md border border-[#2b3647] bg-[#0f1724] px-3 py-2 transition hover:bg-[#152033]"
          >
            Open Dashboard
          </Link>
          <Link
            href="/"
            className="rounded-md border border-[#2b3647] bg-[#0f1724] px-3 py-2 transition hover:bg-[#152033]"
          >
            Home
          </Link>
        </nav>
      </header>

      <Timer />
      <TimeEntry />
    </main>
  );
}
