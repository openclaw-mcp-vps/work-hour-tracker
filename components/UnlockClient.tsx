"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

interface UnlockClientProps {
  defaultSessionId: string;
}

export default function UnlockClient({ defaultSessionId }: UnlockClientProps) {
  const router = useRouter();
  const [sessionId, setSessionId] = useState(defaultSessionId);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  const activate = async () => {
    setStatus("loading");
    setMessage("");

    const response = await fetch("/api/access", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });

    const payload = (await response.json()) as { error?: string; message?: string };
    if (!response.ok) {
      setStatus("error");
      setMessage(payload.error ?? "Unable to verify session.");
      return;
    }

    setStatus("idle");
    setMessage(payload.message ?? "Premium access enabled.");
    router.push("/tracker");
    router.refresh();
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-10 md:px-10">
      <section className="rounded-2xl border border-[#1f2a37] bg-[#141b24] p-8">
        <p className="text-sm uppercase tracking-[0.2em] text-[#9ba7b4]">Premium Activation</p>
        <h1 className="mt-2 text-3xl font-bold text-white">Unlock this device</h1>
        <p className="mt-3 text-[#9ba7b4]">
          Complete checkout using the Stripe payment link, then paste your `session_id` from the success redirect URL to activate the cookie-based paywall access.
        </p>

        <label className="mt-6 block">
          <span className="mb-2 block text-sm font-medium text-[#d4dde7]">Stripe session_id</span>
          <input
            value={sessionId}
            onChange={(event) => setSessionId(event.target.value)}
            placeholder="cs_test_..."
            className="w-full rounded-md border border-[#2b394b] bg-[#0f1722] px-3 py-2 text-sm text-white outline-none focus:border-[#4fd1a5]"
          />
        </label>

        <Button
          type="button"
          onClick={activate}
          disabled={!sessionId || status === "loading"}
          className="mt-5 h-11 w-full bg-[#4fd1a5] text-[#0b1410] hover:bg-[#31b38b]"
        >
          {status === "loading" ? "Verifying session..." : "Activate Premium"}
        </Button>

        {message ? (
          <p className={`mt-3 text-sm ${status === "error" ? "text-[#ffb8b8]" : "text-[#9be7d0]"}`}>{message}</p>
        ) : null}

        <p className="mt-5 text-sm text-[#9ba7b4]">
          Need to purchase first?{" "}
          <Link href="/" className="text-white underline">
            Go back to pricing
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
