import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const baseUrl = "https://work-hour-tracker.app";

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Work Hour Tracker | Anonymous Actual vs Reported Time Tracking",
  description:
    "Track the gap between real productive time and reported hours without surveillance. Anonymous, privacy-first, and built for remote workers.",
  keywords: [
    "work hour tracker",
    "anonymous time tracking",
    "reported vs actual hours",
    "remote work productivity",
    "freelancer time reporting",
  ],
  openGraph: {
    title: "Work Hour Tracker",
    description:
      "See the real gap between your actual productive hours and what you report. Private by default.",
    type: "website",
    url: baseUrl,
    siteName: "Work Hour Tracker",
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Hour Tracker",
    description:
      "Anonymous tracker for actual vs reported work hours. No employer surveillance required.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="bg-[#0d1117] text-[#e6edf3] antialiased">{children}</body>
    </html>
  );
}
