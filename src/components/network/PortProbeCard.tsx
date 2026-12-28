"use client";

import { useState } from "react";
import { Activity, Loader2 } from "lucide-react";
import type { PortProbeResult } from "@/types/network";

export function PortProbeCard() {
  const [host, setHost] = useState("cloudflare.com");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PortProbeResult | null>(null);
  const [error, setError] = useState("");

  async function runProbe(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/network/port-check?host=${encodeURIComponent(host)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Probe failed");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Probe error");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="rounded-lg bg-amber-500/15 p-2 text-amber-400">
          <Activity className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-white">TCP Port Reachability Prober</h2>
          <p className="text-xs text-zinc-400">Check live TCP connectivity on ports 22, 80, 443, 3306, 5432, 8080</p>
        </div>
      </div>

      <form onSubmit={runProbe} className="flex gap-2">
        <input
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="host or IP"
          className="h-10 flex-1 rounded-xl border border-zinc-800 bg-black px-3 text-sm text-white outline-none focus:border-amber-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-amber-500 px-4 text-xs font-bold text-black hover:bg-amber-400 disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
          Probe
        </button>
      </form>

      {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}

      {data ? (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {data.results.map((r) => (
            <div
              key={r.port}
              className="flex items-center justify-between rounded-xl border border-zinc-800 bg-black/70 px-3 py-2 text-xs"
            >
              <div>
                <span className="font-mono font-bold text-white">:{r.port}</span>
                <span className="ml-1.5 text-[11px] text-zinc-500">{r.service}</span>
              </div>
              <span className={r.open ? "font-semibold text-emerald-400" : "text-zinc-500"}>
                {r.open ? `${r.latencyMs}ms` : "Closed"}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
