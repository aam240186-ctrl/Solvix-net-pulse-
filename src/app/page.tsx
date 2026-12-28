import { Radio } from "lucide-react";
import { NetworkOverview } from "@/components/network/NetworkOverview";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <Radio className="size-3.5" /> SOLVIX FORGE SOLUTIONS • NETWORKING SUITE
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Solvix NetPulse
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Real-time DNS, TLS/SSL, HTTP security headers, TCP port reachability, and CIDR subnet diagnostics.
          </p>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs text-zinc-400">
          Backend: <span className="font-mono text-emerald-400">node:dns • node:tls • node:net</span>
        </div>
      </header>

      <NetworkOverview />
    </main>
  );
}
