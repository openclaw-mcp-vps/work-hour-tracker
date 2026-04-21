import Link from "next/link";
import { cookies } from "next/headers";
import { ArrowRight, Lock, Shield, Timer, TrendingUp } from "lucide-react";
import Pricing from "@/components/Pricing";
import { ACCESS_COOKIE } from "@/lib/constants";

const faqs = [
  {
    question: "What data is stored?",
    answer:
      "Only anonymous time entries: timer type (actual or reported), duration, timestamp, and optional note. No names, screenshots, URLs, or keystrokes are collected.",
  },
  {
    question: "How does premium unlock work?",
    answer:
      "After Stripe checkout, your webhook marks the paid session, and /unlock exchanges that session ID for a premium cookie on your browser.",
  },
  {
    question: "Can I sync data across devices?",
    answer:
      "Yes. Premium users can push and restore snapshots through anonymous cloud sync keyed by the premium cookie, not by personal identity.",
  },
  {
    question: "Who can see my tracked time?",
    answer:
      "By default, only your browser. The app is designed for private self-awareness, not employer surveillance.",
  },
];

export default async function HomePage() {
  const cookieStore = await cookies();
  const hasAccess = Boolean(cookieStore.get(ACCESS_COOKIE)?.value);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 py-12 md:px-10">
      <header className="flex items-center justify-between">
        <p className="text-lg font-semibold tracking-tight text-white">Work Hour Tracker</p>
        <nav className="flex items-center gap-4 text-sm text-[#9ba7b4]">
          <a href="#problem" className="hover:text-white">
            Problem
          </a>
          <a href="#solution" className="hover:text-white">
            Solution
          </a>
          <a href="#pricing" className="hover:text-white">
            Pricing
          </a>
          <Link
            href={hasAccess ? "/tracker" : "/unlock"}
            className="rounded-md border border-[#2b394b] px-3 py-2 text-[#d4dde7] hover:border-[#3b4c63]"
          >
            {hasAccess ? "Open App" : "Unlock"}
          </Link>
        </nav>
      </header>

      <section className="grid gap-8 rounded-2xl border border-[#1f2a37] bg-[#111922]/90 p-8 md:grid-cols-[1.3fr_1fr] md:p-12">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-[#4fd1a5]">Anonymous Productivity Intelligence</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white md:text-5xl">
            Track real productive hours against what you report, without exposing your life to monitoring.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-[#9ba7b4]">
            Most remote professionals do deep work in bursts but report time in blocks. Work Hour Tracker makes that gap visible so you can plan better, report honestly, and reduce burnout pressure.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={hasAccess ? "/tracker" : "#pricing"}
              className="inline-flex items-center gap-2 rounded-lg bg-[#4fd1a5] px-5 py-3 font-semibold text-[#0b1410] hover:bg-[#31b38b]"
            >
              {hasAccess ? "Open Tracker" : "Get Premium"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/analytics"
              className="inline-flex items-center gap-2 rounded-lg border border-[#2b394b] px-5 py-3 font-medium text-[#d4dde7] hover:border-[#3b4c63]"
            >
              View Analytics Preview
            </Link>
          </div>
        </div>

        <div className="rounded-xl border border-[#223041] bg-[#0c141d] p-5">
          <p className="text-sm text-[#9ba7b4]">Why people switch</p>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <Timer className="mt-0.5 h-4 w-4 text-[#4fd1a5]" />
              <span>Separate Actual work sessions from Reported billable time in seconds.</span>
            </li>
            <li className="flex gap-3">
              <Shield className="mt-0.5 h-4 w-4 text-[#4fd1a5]" />
              <span>No identity fields, no invasive telemetry, no employer dashboards.</span>
            </li>
            <li className="flex gap-3">
              <TrendingUp className="mt-0.5 h-4 w-4 text-[#4fd1a5]" />
              <span>Find over-reporting pressure days before they become chronic stress.</span>
            </li>
            <li className="flex gap-3">
              <Lock className="mt-0.5 h-4 w-4 text-[#4fd1a5]" />
              <span>Premium features stay behind cookie-based access.</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="problem" className="grid gap-6 md:grid-cols-3">
        <article className="rounded-xl border border-[#1f2a37] bg-[#141b24] p-6">
          <h3 className="text-xl font-semibold text-white">The pressure gap</h3>
          <p className="mt-3 text-[#9ba7b4]">
            Knowledge work has context switching, meetings, and waiting time. Reporting systems still expect smooth 8-hour outputs.
          </p>
        </article>
        <article className="rounded-xl border border-[#1f2a37] bg-[#141b24] p-6">
          <h3 className="text-xl font-semibold text-white">The visibility trap</h3>
          <p className="mt-3 text-[#9ba7b4]">
            Existing trackers often monitor behavior instead of outcomes, turning productivity tools into surveillance systems.
          </p>
        </article>
        <article className="rounded-xl border border-[#1f2a37] bg-[#141b24] p-6">
          <h3 className="text-xl font-semibold text-white">The planning failure</h3>
          <p className="mt-3 text-[#9ba7b4]">
            Without true actual-vs-reported numbers, estimates and workload planning stay disconnected from reality.
          </p>
        </article>
      </section>

      <section id="solution" className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-8">
        <h2 className="text-3xl font-bold text-white">A private system built for how work really happens</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#1f2a37] bg-[#0f1722] p-5">
            <h3 className="text-lg font-semibold text-white">Two-track timer</h3>
            <p className="mt-2 text-[#9ba7b4]">
              Log Actual focus sessions and Reported sessions separately. Add notes to capture what happened without exposing clients or employers.
            </p>
          </div>
          <div className="rounded-xl border border-[#1f2a37] bg-[#0f1722] p-5">
            <h3 className="text-lg font-semibold text-white">Gap analytics</h3>
            <p className="mt-2 text-[#9ba7b4]">
              Spot daily and weekly mismatch trends, then use practical recommendations to rebalance your schedule and reporting.
            </p>
          </div>
          <div className="rounded-xl border border-[#1f2a37] bg-[#0f1722] p-5">
            <h3 className="text-lg font-semibold text-white">Anonymous by default</h3>
            <p className="mt-2 text-[#9ba7b4]">
              No account is required to start. Local-first storage keeps your data private unless you explicitly use premium sync.
            </p>
          </div>
          <div className="rounded-xl border border-[#1f2a37] bg-[#0f1722] p-5">
            <h3 className="text-lg font-semibold text-white">Premium cookie paywall</h3>
            <p className="mt-2 text-[#9ba7b4]">
              Tool routes are protected behind a premium access cookie issued after verified payment session activation.
            </p>
          </div>
        </div>
      </section>

      <Pricing hasAccess={hasAccess} />

      <section id="faq" className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-8">
        <h2 className="text-3xl font-bold text-white">FAQ</h2>
        <div className="mt-6 space-y-5">
          {faqs.map((item) => (
            <article key={item.question} className="rounded-lg border border-[#1f2a37] bg-[#0f1722] p-5">
              <h3 className="text-lg font-semibold text-white">{item.question}</h3>
              <p className="mt-2 text-[#9ba7b4]">{item.answer}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
