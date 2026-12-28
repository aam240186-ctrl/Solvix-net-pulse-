"use client";

import { useState } from "react";
import { Network, Loader2 } from "lucide-react";
import type { SubnetCalcResult } from "@/types/network";

export function SubnetCalcCard() {
  const [cidr, setCidr] = useState("192.168.10.0/24");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SubnetCalcResult | null>(null);
  const [error, setError] = useState("");

  async function runCalc(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/network/subnet?cidr=${encodeURIComponent(cidr)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Calculation failed");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "CIDR error");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-lg lg:col-span-2">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="rounded-lg bg-sky-500/15 p-2 text-sky-400">
          <Network className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-white">IPv4 CIDR &amp; Subnet Calculator</h2>
          <p className="text-xs text-zinc-400">Compute network, broadcast, netmask, and usable host ranges</p>
        </div>
      </div>

      <form onSubmit={runCalc} className="flex gap-2">
        <input
          value={cidr}
          onChange={(e) => setCidr(e.target.value)}
          placeholder="10.0.0.0/16"
          className="h-10 flex-1 rounded-xl border border-zinc-800 bg-black px-3 font-mono text-sm text-white outline-none focus:border-sky-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-sky-500 px-4 text-xs font-bold text-black hover:bg-sky-400 disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
          Calculate
        </button>
      </form>

      {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}

      {data ? (
        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-zinc-800 bg-black/70 p-4 font-mono text-xs sm:grid-cols-4">
          <div>
            <span className="block text-zinc-500">Network</span>
            <span className="text-white">{data.networkAddress}</span>
          </div>
          <div>
            <span className="block text-zinc-500">Broadcast</span>
            <span className="text-white">{data.broadcastAddress}</span>
          </div>
          <div>
            <span className="block text-zinc-500">Netmask</span>
            <span className="text-cyan-400">{data.netmask}</span>
          </div>
          <div>
            <span className="block text-zinc-500">Usable Hosts</span>
            <span className="text-emerald-400">{data.usableHosts.toLocaleString()}</span>
          </div>
          <div className="col-span-2">
            <span className="block text-zinc-500">Usable IP Range</span>
            <span className="text-zinc-200">
              {data.firstUsable} — {data.lastUsable}
            </span>
          </div>
          <div className="col-span-2">
            <span className="block text-zinc-500">Wildcard Mask</span>
            <span className="text-zinc-200">{data.wildcardMask}</span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
