import type { Metadata } from "next";
import UnlockClient from "@/components/UnlockClient";

export const metadata: Metadata = {
  title: "Unlock Premium | Work Hour Tracker",
  description: "Activate premium tracker access on this device with your Stripe checkout session ID.",
};

export default async function UnlockPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const params = await searchParams;

  return <UnlockClient defaultSessionId={params.session_id ?? ""} />;
}
