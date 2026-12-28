"use client";

import { useState } from "react";
import { Lock, Loader2 } from "lucide-react";
import type { SslInspectResult } from "@/types/network";

export function SslInspectorCard() {
  const [host, setHost] = useState("github.com");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<SslInspectResult | null>(null);
  const [error, setError] = useState("");

  async function runInspect(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/network/ssl?host=${encodeURIComponent(host)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "SSL check failed");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "SSL error");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="rounded-lg bg-emerald-500/15 p-2 text-emerald-400">
          <Lock className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-white">TLS / SSL Certificate Inspector</h2>
          <p className="text-xs text-zinc-400">Verify issuer, protocol, and days until expiry</p>
        </div>
      </div>

      <form onSubmit={runInspect} className="flex gap-2">
        <input
          value={host}
          onChange={(e) => setHost(e.target.value)}
          placeholder="domain.com"
          className="h-10 flex-1 rounded-xl border border-zinc-800 bg-black px-3 text-sm text-white outline-none focus:border-emerald-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-500 px-4 text-xs font-bold text-black hover:bg-emerald-400 disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
          Inspect
        </button>
      </form>

      {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}

      {data ? (
        <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-zinc-800 bg-black/70 p-3 text-xs">
          <div>
            <span className="block text-zinc-500">Issuer</span>
            <span className="font-medium text-white">{data.issuer}</span>
          </div>
          <div>
            <span className="block text-zinc-500">Protocol</span>
            <span className="font-mono text-emerald-400">{data.protocol || "TLS"}</span>
          </div>
          <div>
            <span className="block text-zinc-500">Subject</span>
            <span className="font-mono text-zinc-200">{data.subject}</span>
          </div>
          <div>
            <span className="block text-zinc-500">Days Left</span>
            <span className="font-bold text-cyan-400">{data.daysRemaining} days</span>
          </div>
        </div>
      ) : null}
    </section>
  );
}
