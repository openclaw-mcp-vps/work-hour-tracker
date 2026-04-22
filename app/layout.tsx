import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";

import "./globals.css";

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"]
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  metadataBase: new URL("https://work-hour-tracker.app"),
  title: {
    default: "Work Hour Tracker | Private Actual vs Reported Hours",
    template: "%s | Work Hour Tracker"
  },
  description:
    "Anonymous tracker for actual work hours versus reported billable hours. Understand your productivity gap without employer surveillance.",
  keywords: [
    "anonymous time tracker",
    "remote work productivity",
    "billable hour tracker",
    "privacy first work log",
    "actual vs reported hours"
  ],
  openGraph: {
    title: "Work Hour Tracker",
    description:
      "Track actual vs reported work hours privately. Local-first logging with encrypted cloud sync.",
    url: "https://work-hour-tracker.app",
    siteName: "Work Hour Tracker",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Work Hour Tracker",
    description:
      "Anonymous tracker for productive time vs reported hours with encrypted backup support."
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${sora.variable} ${jetBrainsMono.variable} bg-[#0d1117] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
