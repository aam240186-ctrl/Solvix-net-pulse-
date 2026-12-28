"use client";

import { useState } from "react";
import { ShieldCheck, Loader2 } from "lucide-react";
import type { HttpAuditResult } from "@/types/network";

export function HttpLatencyCard() {
  const [url, setUrl] = useState("https://vercel.com");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<HttpAuditResult | null>(null);
  const [error, setError] = useState("");

  async function runAudit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/network/headers?url=${encodeURIComponent(url)}`);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Audit failed");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "HTTP audit error");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="rounded-lg bg-violet-500/15 p-2 text-violet-400">
          <ShieldCheck className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-white">HTTP Latency &amp; Security Headers</h2>
          <p className="text-xs text-zinc-400">Measure TTFB latency and audit HSTS, CSP &amp; X-Frame headers</p>
        </div>
      </div>

      <form onSubmit={runAudit} className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="h-10 flex-1 rounded-xl border border-zinc-800 bg-black px-3 text-sm text-white outline-none focus:border-violet-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-violet-500 px-4 text-xs font-bold text-white hover:bg-violet-400 disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
          Audit
        </button>
      </form>

      {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}

      {data ? (
        <div className="mt-4 space-y-2 rounded-xl border border-zinc-800 bg-black/70 p-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-mono text-zinc-300">
              HTTP {data.status} • {data.ttfbMs} ms
            </span>
            <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 font-bold text-violet-300">
              Score: {data.score}/100
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
            {Object.entries(data.securityHeaders).map(([k, v]) => (
              <div key={k} className="flex items-center justify-between rounded bg-zinc-900/80 px-2 py-1">
                <span className="text-zinc-400">{k}</span>
                <span className={v ? "text-emerald-400" : "text-red-400"}>{v ? "PASS" : "MISSING"}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
