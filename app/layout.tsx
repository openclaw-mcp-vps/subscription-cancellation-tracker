import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SubTrack – Track & Cancel Forgotten Subscriptions",
  description: "Connect your bank account to automatically detect recurring subscriptions and cancel unwanted ones with one click."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="88b41515-f275-4583-bb2b-32fd3cd092ea"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
