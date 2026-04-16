import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "WorkHourTracker — Track Actual vs Reported Hours",
  description: "Anonymously track your actual work hours versus what you report. Privacy-first, no account required."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
