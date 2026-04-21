import Link from "next/link";

interface PricingProps {
  hasAccess: boolean;
}

export default function Pricing({ hasAccess }: PricingProps) {
  const stripePaymentLink = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK;

  return (
    <section id="pricing" className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-8 shadow-2xl">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-[#9ba7b4]">Simple Pricing</p>
        <h2 className="mt-2 text-3xl font-bold text-white">$8/month for private productivity clarity</h2>
        <p className="mt-3 text-[#9ba7b4]">
          Unlimited tracking, detailed trend analytics, and optional anonymous cloud sync tied to a premium cookie on your device.
        </p>

        <div className="mt-8 rounded-xl border border-[#253142] bg-[#0f1722] p-6">
          <p className="text-5xl font-bold text-white">$8</p>
          <p className="mt-1 text-sm text-[#9ba7b4]">per month, cancel anytime</p>

          {hasAccess ? (
            <Link
              href="/tracker"
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#4fd1a5] px-4 py-3 font-semibold text-[#0b1410] transition hover:bg-[#31b38b]"
            >
              Open Your Tracker
            </Link>
          ) : stripePaymentLink ? (
            <a
              href={stripePaymentLink}
              className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-[#4fd1a5] px-4 py-3 font-semibold text-[#0b1410] transition hover:bg-[#31b38b]"
            >
              Buy Premium Access
            </a>
          ) : (
            <p className="mt-6 rounded-lg border border-[#6f2e2e] bg-[#2a1616] p-3 text-sm text-[#ffb8b8]">
              Stripe payment link is not configured yet. Set `NEXT_PUBLIC_STRIPE_PAYMENT_LINK`.
            </p>
          )}

          {!hasAccess && (
            <Link
              href="/unlock"
              className="mt-3 inline-flex w-full items-center justify-center rounded-lg border border-[#2b394b] px-4 py-3 text-sm font-medium text-[#d4dde7] transition hover:border-[#3b4c63]"
            >
              Already paid? Unlock this device
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
