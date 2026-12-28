import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Solvix NetPulse | Full-Stack Network Diagnostics & Security Suite",
  description:
    "Live DNS resolver, TLS/SSL certificate inspector, HTTP security header auditor, TCP port prober, and IPv4 CIDR subnet calculator.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
