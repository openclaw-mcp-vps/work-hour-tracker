"use client";

import { useMemo, useState } from "react";
import { ShieldCheck, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

interface PricingCardProps {
  unlocked: boolean;
}

export default function PricingCard({ unlocked }: PricingCardProps) {
  const [unlocking, setUnlocking] = useState(false);
  const [message, setMessage] = useState("");

  const paymentLink = useMemo(() => process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK, []);

  async function unlockDevice() {
    setUnlocking(true);
    setMessage("");

    try {
      const response = await fetch("/api/access/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ checkoutAcknowledged: true })
      });

      if (!response.ok) {
        throw new Error("Failed to unlock");
      }

      setMessage("Premium unlocked on this device. Redirecting...");
      window.location.href = "/tracker";
    } catch {
      setMessage("Unable to unlock. Complete checkout first, then try again.");
    } finally {
      setUnlocking(false);
    }
  }

  return (
    <Card className="mx-auto max-w-xl border-cyan-400/20 bg-[#101827]">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Sparkles className="h-6 w-6 text-cyan-300" />
          Private Pro Plan
        </CardTitle>
        <CardDescription>
          Designed for remote professionals who need honest self-visibility without surveillance.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-4xl font-bold text-cyan-200">
          $8<span className="text-base font-normal text-slate-400"> / month</span>
        </p>
        <ul className="space-y-2 text-sm text-slate-200">
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
            Anonymous local tracking for actual vs reported hours.
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
            Encrypted cloud sync with user-controlled passphrase.
          </li>
          <li className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 text-emerald-300" />
            Private analytics dashboard with workload gap insights.
          </li>
        </ul>
      </CardContent>
      <CardFooter className="flex flex-col items-stretch gap-3">
        <a href={paymentLink} className="w-full" target="_blank" rel="noreferrer">
          <Button className="w-full" size="lg" disabled={!paymentLink}>
            Buy Private Pro with Stripe
          </Button>
        </a>
        <Button variant="secondary" className="w-full" onClick={unlockDevice} disabled={unlocking}>
          I completed checkout, unlock this device
        </Button>
        {unlocked ? (
          <p className="text-center text-sm text-emerald-300">Premium already active on this device.</p>
        ) : null}
        <p className="text-center text-xs text-slate-400">
          Configure your Stripe Payment Link to redirect back to this app after checkout.
        </p>
        {message ? <p className="text-center text-sm text-slate-300">{message}</p> : null}
      </CardFooter>
    </Card>
  );
}
