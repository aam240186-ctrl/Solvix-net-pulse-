"use client";

import { useState } from "react";
import { Globe, Loader2 } from "lucide-react";
import type { DnsLookupResult, DnsRecordType } from "@/types/network";

const TYPES: DnsRecordType[] = ["A", "AAAA", "MX", "TXT", "NS", "CNAME"];

export function DnsLookupCard() {
  const [domain, setDomain] = useState("google.com");
  const [type, setType] = useState<DnsRecordType>("A");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DnsLookupResult | null>(null);
  const [error, setError] = useState("");

  async function runLookup(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/network/dns?domain=${encodeURIComponent(domain)}&type=${encodeURIComponent(type)}`
      );
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Lookup failed");
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "DNS error");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-950/80 p-5 shadow-lg">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="rounded-lg bg-cyan-500/15 p-2 text-cyan-400">
          <Globe className="size-4" />
        </span>
        <div>
          <h2 className="text-sm font-bold text-white">DNS Record Resolver</h2>
          <p className="text-xs text-zinc-400">Query live A, AAAA, MX, TXT, NS &amp; CNAME records</p>
        </div>
      </div>

      <form onSubmit={runLookup} className="flex flex-wrap gap-2">
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="example.com"
          className="h-10 flex-1 rounded-xl border border-zinc-800 bg-black px-3 text-sm text-white outline-none focus:border-cyan-400"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as DnsRecordType)}
          className="h-10 rounded-xl border border-zinc-800 bg-black px-3 text-sm text-white outline-none"
        >
          {TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-cyan-500 px-4 text-xs font-bold text-black hover:bg-cyan-400 disabled:opacity-50"
        >
          {loading ? <Loader2 className="size-3.5 animate-spin" /> : null}
          Resolve
        </button>
      </form>

      {error ? <p className="mt-3 text-xs text-red-400">{error}</p> : null}

      {data ? (
        <div className="mt-4 rounded-xl border border-zinc-800 bg-black/70 p-3 text-xs">
          <div className="mb-2 flex justify-between text-zinc-400">
            <span>
              {data.domain} ({data.recordType})
            </span>
            <span className="font-mono text-emerald-400">{data.latencyMs} ms</span>
          </div>
          <pre className="max-h-40 overflow-auto font-mono text-zinc-200">
            {JSON.stringify(data.records, null, 2)}
          </pre>
        </div>
      ) : null}
    </section>
  );
}
