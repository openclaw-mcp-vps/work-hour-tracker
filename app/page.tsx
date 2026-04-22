import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, ChartNoAxesCombined, LockKeyhole, Timer } from "lucide-react";

import PricingCard from "@/components/PricingCard";

const faqItems = [
  {
    question: "Do you store my identity or employer details?",
    answer:
      "No. The app is anonymous by default and saves only the time data you enter. There is no account requirement for local tracking."
  },
  {
    question: "What is the difference between actual and reported time?",
    answer:
      "Actual time is what your timer captures during focused work. Reported time is what you log toward your manager, client, or timesheet. The dashboard shows the gap so you can plan better."
  },
  {
    question: "How does encrypted sync work?",
    answer:
      "Premium users can sync encrypted payloads to the cloud. The server receives only encrypted blobs and a hash key, never readable entries."
  },
  {
    question: "Can I use this as a freelancer?",
    answer:
      "Yes. Many freelancers use it to compare deep-work hours against client-facing billable reports and calibrate estimates."
  }
];

export default async function HomePage() {
  const cookieStore = await cookies();
  const unlocked = cookieStore.get("wh_access")?.value === "granted";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-20 pt-8 md:px-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">work-hour-tracker</p>
          <h1 className="mt-1 text-lg font-semibold">Private Actual vs Reported Work Analytics</h1>
        </div>
        <nav className="flex gap-2">
          <Link
            href={unlocked ? "/tracker" : "#pricing"}
            className="rounded-md border border-[#2b3647] bg-[#0f1724] px-3 py-2 text-sm text-slate-200 transition hover:bg-[#131f30]"
          >
            {unlocked ? "Open Tracker" : "Get Access"}
          </Link>
          <Link
            href={unlocked ? "/dashboard" : "#pricing"}
            className="rounded-md border border-[#2b3647] bg-[#0f1724] px-3 py-2 text-sm text-slate-200 transition hover:bg-[#131f30]"
          >
            Dashboard
          </Link>
        </nav>
      </header>

      <section className="mt-14 grid gap-10 md:grid-cols-[1.15fr_1fr] md:items-center">
        <div>
          <p className="inline-flex items-center rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-cyan-200">
            Built for remote professionals under reporting pressure
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">
            Measure what you actually do, not just what you report.
          </h2>
          <p className="mt-5 max-w-2xl text-base text-slate-300 md:text-lg">
            Work happens in bursts. Meetings, context-switching, and admin time distort your day. Work Hour Tracker
            gives you a private, anonymous record of real focused output versus the hours you submit.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={unlocked ? "/tracker" : "#pricing"}
              className="inline-flex items-center rounded-md bg-cyan-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-cyan-400"
            >
              {unlocked ? "Continue Tracking" : "Start Private Pro"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <a
              href="#how-it-works"
              className="rounded-md border border-[#2b3647] bg-[#0f1724] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:bg-[#152033]"
            >
              See How It Works
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#2b3647] bg-[#0f1724] p-6 shadow-[0_20px_80px_-40px_rgba(34,211,238,0.4)]">
          <p className="text-sm uppercase tracking-[0.16em] text-slate-400">What you get</p>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex items-start gap-3">
              <Timer className="mt-1 h-4 w-4 text-cyan-300" />
              Dual logging: actual focused minutes and manager-reported minutes in one session.
            </li>
            <li className="flex items-start gap-3">
              <ChartNoAxesCombined className="mt-1 h-4 w-4 text-cyan-300" />
              Weekly trend visualization to identify over-reporting patterns and burnout risk.
            </li>
            <li className="flex items-start gap-3">
              <LockKeyhole className="mt-1 h-4 w-4 text-cyan-300" />
              Local-first by default, with optional encrypted sync for backups across devices.
            </li>
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="mt-20 grid gap-4 md:grid-cols-3">
        <article className="rounded-xl border border-[#2a3448] bg-[#0f1724] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Problem</p>
          <h3 className="mt-2 text-xl font-semibold">Time reports punish honesty</h3>
          <p className="mt-3 text-sm text-slate-300">
            Most reporting systems reward inflated estimates. That creates stress and removes visibility into real
            productivity.
          </p>
        </article>
        <article className="rounded-xl border border-[#2a3448] bg-[#0f1724] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Solution</p>
          <h3 className="mt-2 text-xl font-semibold">Track both realities</h3>
          <p className="mt-3 text-sm text-slate-300">
            Capture your focused output and reported totals side by side, then quantify the gap with private analytics.
          </p>
        </article>
        <article className="rounded-xl border border-[#2a3448] bg-[#0f1724] p-5">
          <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">Outcome</p>
          <h3 className="mt-2 text-xl font-semibold">Plan with confidence</h3>
          <p className="mt-3 text-sm text-slate-300">
            Improve estimates, reduce guilt around invisible work, and protect your boundaries without giving data to
            your employer.
          </p>
        </article>
      </section>

      <section id="pricing" className="mt-20">
        <h2 className="text-3xl font-semibold">One plan. Private by design.</h2>
        <p className="mt-2 max-w-2xl text-slate-300">
          Built for developers, consultants, and creators dealing with strict time reporting. Pay once monthly, keep
          full control over your own activity data.
        </p>
        <div className="mt-6">
          <PricingCard unlocked={unlocked} />
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-3xl font-semibold">FAQ</h2>
        <div className="mt-5 grid gap-3">
          {faqItems.map((item) => (
            <article key={item.question} className="rounded-xl border border-[#2a3448] bg-[#0f1724] p-5">
              <h3 className="text-lg font-semibold">{item.question}</h3>
              <p className="mt-2 text-sm text-slate-300">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
