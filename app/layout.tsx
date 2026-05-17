import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "PillSync – Smart Medication Reminders",
  description: "Smart medication reminders that adapt to your schedule using calendar integration."
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c691a004-9ce2-42a3-a190-7781a0951aeb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
